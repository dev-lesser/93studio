import Flutter
import UIKit

/// UIAlertController로 업데이트를 묻고 App Store를 연다. 판단은 Dart 쪽이 한다.
public class StudioUpdatePlugin: NSObject, FlutterPlugin {
  private static let dismissedKey = "studio_update.dismissed"

  public static func register(with registrar: FlutterPluginRegistrar) {
    let channel = FlutterMethodChannel(name: "studio_update", binaryMessenger: registrar.messenger())
    registrar.addMethodCallDelegate(StudioUpdatePlugin(), channel: channel)
  }

  public func handle(_ call: FlutterMethodCall, result: @escaping FlutterResult) {
    let args = call.arguments as? [String: Any] ?? [:]
    switch call.method {
    case "version":
      result(Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "")
    case "getDismissed":
      result(UserDefaults.standard.string(forKey: Self.dismissedKey))
    case "setDismissed":
      UserDefaults.standard.set(args["version"] as? String, forKey: Self.dismissedKey)
      result(nil)
    case "open":
      guard let s = args["url"] as? String, let url = URL(string: s) else {
        result(false)
        return
      }
      UIApplication.shared.open(url) { result($0) }
    case "alert":
      alert(args, result: result)
    default:
      result(FlutterMethodNotImplemented)
    }
  }

  /// 누른 버튼 번호(0 = later, 1 = update)를 돌려준다. 띄울 곳이 없으면 -1.
  private func alert(_ args: [String: Any], result: @escaping FlutterResult) {
    guard let top = Self.topController() else {
      result(-1)
      return
    }
    let alert = UIAlertController(
      title: args["title"] as? String, message: args["message"] as? String, preferredStyle: .alert)
    if let later = args["later"] as? String {
      alert.addAction(UIAlertAction(title: later, style: .cancel) { _ in result(0) })
    }
    let update = UIAlertAction(title: args["update"] as? String, style: .default) { _ in result(1) }
    alert.addAction(update)
    alert.preferredAction = update
    top.present(alert, animated: true)
  }

  private static func topController() -> UIViewController? {
    let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
    let window = scenes.flatMap { $0.windows }.first { $0.isKeyWindow } ?? scenes.first?.windows.first
    var top = window?.rootViewController
    while let presented = top?.presentedViewController { top = presented }
    return top
  }
}

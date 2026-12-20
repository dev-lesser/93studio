#
# To learn more about a Podspec see http://guides.cocoapods.org/syntax/podspec.html.
# Run `pod lib lint studio_update.podspec` to validate before publishing.
#
Pod::Spec.new do |s|
  s.name             = 'studio_update'
  s.version          = '1.0.0'
  s.summary          = 'Native store update alert for 93studio apps.'
  s.description      = <<-DESC
Native store update alert for 93studio apps.
                       DESC
  s.homepage         = 'https://github.com/dev-Lesser/93studio'
  s.license          = { :type => 'Proprietary' }
  s.author           = { '93studio' => '' }
  s.source           = { :path => '.' }
  s.source_files = 'studio_update/Sources/studio_update/**/*'
  s.dependency 'Flutter'
  s.platform = :ios, '15.0'

  # Flutter.framework does not contain a i386 slice.
  s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES', 'EXCLUDED_ARCHS[sdk=iphonesimulator*]' => 'i386' }
  s.swift_version = '5.0'

  # If your plugin requires a privacy manifest, for example if it uses any
  # required reason APIs, update the PrivacyInfo.xcprivacy file to describe your
  # plugin's privacy impact, and then uncomment this line. For more information,
  # see https://developer.apple.com/documentation/bundleresources/privacy_manifest_files
  # s.resource_bundles = {'studio_update_privacy' => ['studio_update/Sources/studio_update/PrivacyInfo.xcprivacy']}
end

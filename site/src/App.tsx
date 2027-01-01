import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {useEffect, useState} from 'react';
import {Reveal} from './motion';
import {Logo} from './Logo';
import {APPS, type App} from './apps';

const CONTACT_EMAIL = 'mindful.kit.app@gmail.com';
const ADDRESS = ['3224, 26 Teheran-ro 6-gil', 'Gangnam-gu, Seoul, 06240', 'Republic of Korea'];

function Header() {
  return (
    <HStack hAlign="between" vAlign="center" paddingBlock={5}>
      <a className="brand" href="./"><Logo height={32} /></a>
      <HStack gap={5} vAlign="center">
        <Link href="#apps">Apps</Link>
        <Link href="#contact">Contact</Link>
      </HStack>
    </HStack>
  );
}

function Hero() {
  return (
    <VStack gap={6} paddingBlock={10} maxWidth={820}>
      <div className="rise" style={{['--d' as string]: '80ms'}}>
        <Heading level={1} type="display-1" textWrap="balance">
          We make what doesn't exist yet.
        </Heading>
      </div>
      <Text className="rise" style={{['--d' as string]: '200ms'}} type="large" color="secondary" textWrap="pretty">
        93studio builds software: mobile apps, games, web services and projects for clients.
      </Text>
      <HStack gap={3} className="rise" style={{['--d' as string]: '320ms'}}>
        <Button label="See our apps" variant="primary" href="#apps" />
        <Button label="Get in touch" variant="secondary" href="#contact" />
      </HStack>
    </VStack>
  );
}

const STORES = [
  {key: 'appStore', label: 'App Store'},
  {key: 'googlePlay', label: 'Google Play'},
] as const;

function Availability({app}: {app: App}) {
  const live = STORES.filter((store) => app[store.key]);
  const soon = STORES.filter((store) => !app[store.key]).map((store) => store.label);
  return (
    <HStack gap={2} vAlign="center" wrap="wrap">
      {live.map((store) => (
        <a key={store.key} className="status status-live" href={app[store.key]}>{store.label}</a>
      ))}
      {soon.length > 0 && <span className="status">Coming soon to {soon.join(' and ')}</span>}
    </HStack>
  );
}

function AppPanel({app}: {app: App}) {
  return (
    <div className={`band band-${app.id} panel`}>
      <Grid width="100%" columns={{minWidth: 300, repeat: 'fit'}} gap={4}>
        <VStack gap={5} padding={8} justify="center">
          <VStack gap={2}>
            <Heading level={3} type="display-3" color="inherit">{app.name}</Heading>
            <Text type="large" color="inherit" textWrap="balance">{app.tagline}</Text>
          </VStack>
          <Text className="sub" color="inherit" textWrap="pretty">{app.description}</Text>
          <Availability app={app} />
          <HStack gap={4}>
            <Link className="bandlink" href={`./privacy/${app.id}.html`} type="inherit">Privacy policy</Link>
            {app.hasLicenses && <Link className="bandlink" href={`./licenses/${app.id}.html`} type="inherit">Licenses</Link>}
          </HStack>
        </VStack>
        <HStack hAlign="center" vAlign="end">
          <div className="screen">
            <img src={`./assets/${app.id}-screen.jpg`} alt={app.screenAlt} />
          </div>
        </HStack>
      </Grid>
    </div>
  );
}

const appFromHash = () => APPS.find((app) => `#${app.id}` === window.location.hash);

/* Every app stays visible as an icon; one panel shows the chosen one, so the
   page does not grow longer as apps are added. */
function Apps() {
  const [selected, setSelected] = useState<App>(() => appFromHash() ?? APPS[0]);

  useEffect(() => {
    const show = () => {
      const app = appFromHash();
      if (!app) return;
      setSelected(app);
      // After a frame, and without smoothing: a smooth scroll started while the page is still loading is dropped.
      requestAnimationFrame(() => document.getElementById('apps')?.scrollIntoView({behavior: 'instant'}));
    };
    show();
    window.addEventListener('hashchange', show);
    return () => window.removeEventListener('hashchange', show);
  }, []);

  const select = (app: App) => {
    setSelected(app);
    window.history.replaceState(null, '', `#${app.id}`);
  };

  return (
    <VStack gap={6} paddingBlock={10} id="apps">
      <Heading level={2} type="display-2">Our apps</Heading>
      <Reveal>
        <VStack gap={4}>
          <HStack className="pick-row" gap={2} wrap="wrap" role="group" aria-label="Choose an app">
            {APPS.map((app) => (
              <button key={app.id} type="button" className="pick" aria-pressed={app.id === selected.id} aria-controls="app-panel" onClick={() => select(app)}>
                <img className="icon" src={`./assets/${app.id}-icon.png`} alt="" width={56} height={56} />
                <span>{app.name}</span>
              </button>
            ))}
          </HStack>
          <div id="app-panel" aria-live="polite">
            <AppPanel key={selected.id} app={selected} />
          </div>
        </VStack>
      </Reveal>
    </VStack>
  );
}

function Contact() {
  return (
    <Reveal>
      <VStack gap={4} paddingBlock={6} id="contact">
        <Divider />
        <Grid width="100%" columns={{minWidth: 220, repeat: 'fit'}} gap={4}>
          <VStack gap={1}>
            <Text size="sm" weight="semibold">Contact</Text>
            <Link href={`mailto:${CONTACT_EMAIL}`} size="sm">{CONTACT_EMAIL}</Link>
          </VStack>
          <address className="addr">
            <VStack gap={0.5}>
              <Text size="sm" weight="semibold">93studio</Text>
              {ADDRESS.map((line) => <Text key={line} size="sm" color="secondary">{line}</Text>)}
            </VStack>
          </address>
        </Grid>
        <Text size="xsm" color="secondary">© 2026–2027 93studio. All rights reserved.</Text>
      </VStack>
    </Reveal>
  );
}

export function App() {
  return (
    <>
      <a className="skip" href="#apps">Skip to apps</a>
      <Layout
        contentWidth={1120}
        content={
          <LayoutContent role="main" padding={6}>
            <Header />
            <Hero />
            <Apps />
            <Contact />
          </LayoutContent>
        }
      />
    </>
  );
}

import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {Reveal, CountNumber} from './motion';

const CONTACT_EMAIL = 'mindful.kit.app@gmail.com';
const ADDRESS = ['3224, 26 Teheran-ro 6-gil', 'Gangnam-gu, Seoul, 06240', 'Republic of Korea'];

function AppIcon({name}: {name: string}) {
  return <img className="icon" src={`./assets/${name}-icon.png`} alt="" width={56} height={56} />;
}

function AppHeader({name}: {name: string}) {
  return (
    <HStack gap={3} vAlign="center">
      <AppIcon name={name} />
      <span className="status">Coming soon to Google Play</span>
    </HStack>
  );
}

function Header() {
  return (
    <HStack hAlign="between" vAlign="center" paddingBlock={5}>
      <Text type="large" weight="bold">93studio</Text>
      <HStack gap={5} vAlign="center">
        <Link href="#apps">Apps</Link>
        <Link href="#about">About</Link>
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
        93studio is an independent app studio in Seoul. We look for everyday problems that nothing solves well, then build the app ourselves: a family fever log, a checkbook that matches your bank, a daily Saju reading.
      </Text>
      <HStack gap={3} className="rise" style={{['--d' as string]: '320ms'}}>
        <Button label="See our apps" variant="primary" href="#apps" />
        <Button label="Get in touch" variant="secondary" href="#contact" />
      </HStack>
    </VStack>
  );
}

function Mimamo() {
  return (
    <Reveal className="band band-mimamo" id="mimamo">
      <VStack padding={8}><Grid width="100%" columns={{minWidth: 300, repeat: 'fit'}} gap={6} align="center">
        <VStack gap={5}>
          <AppHeader name="mimamo" />
          <VStack gap={2}>
            <Heading level={3} type="display-3" color="inherit">Mimamo</Heading>
            <Text type="large" color="inherit" textWrap="balance">
              A fever and medicine log for the whole family.
            </Text>
          </VStack>
          <Text className="sub" color="inherit" textWrap="pretty">
            Record a temperature, a symptom or a dose in a few taps, and see how long ago the last
            dose was given. Everything stays on the phone, with no sign-up. Available in English,
            Korean and Japanese.
          </Text>
          <Link className="bandlink" href="./privacy/mimamo.html" type="inherit">Privacy policy</Link>
        </VStack>
        <HStack hAlign="center">
          <div className="phone">
            <img src="./assets/mimamo-home.png" alt="Mimamo home screen showing the last temperature, 36.9 degrees, and two medicines with log dose buttons" width={720} height={1280} loading="lazy" />
          </div>
        </HStack>
      </Grid></VStack>
    </Reveal>
  );
}

function Evencheck() {
  return (
    <Reveal className="band band-evencheck" id="evencheck" delay={0}>
      <VStack gap={6} padding={8} justify="between" height="100%">
        <VStack gap={5}>
          <AppHeader name="evencheck" />
          <VStack gap={2}>
            <Heading level={3} type="display-3" color="inherit">Evencheck</Heading>
            <Text type="large" color="inherit" textWrap="balance">
              A checkbook register that matches your bank to the cent.
            </Text>
          </VStack>
          <Text className="sub" color="inherit" textWrap="pretty">
            Log checks and deposits, tick each one when your bank shows it, and watch the
            difference shrink to zero. It never asks for your bank login.
          </Text>
        </VStack>
        <VStack gap={1}>
          <CountNumber from={142.18} to={0} decimals={2} prefix="$" label="Difference of $0.00" hint="Press to replay the count down" />
          <Text className="sub" color="inherit" size="sm">The difference, once you are even</Text>
        </VStack>
        <Link className="bandlink" href="./privacy/evencheck.html" type="inherit">Privacy policy</Link>
      </VStack>
    </Reveal>
  );
}

function Wolha() {
  return (
    <Reveal className="band band-wolha" id="wolha" delay={120}>
      <VStack gap={6} padding={8} justify="between" height="100%">
        <VStack gap={5}>
          <AppHeader name="wolha" />
          <VStack gap={2}>
            <Heading level={3} type="display-3" color="inherit">Wolha</Heading>
            <Text type="large" color="inherit" textWrap="balance">
              A daily Saju reading, in pixel-art form.
            </Text>
          </VStack>
          <Text className="sub" color="inherit" textWrap="pretty">
            Saju is the Korean four-pillars tradition. Wolha turns a birth date into a daily score,
            a weekly reading and a pixel character. The app is currently in Korean.
          </Text>
        </VStack>
        <VStack gap={1}>
          <CountNumber from={0} to={82} label="Today's score of 82" hint="Press to replay the count up" />
          <Text className="sub" color="inherit" size="sm">Today's score, out of 100</Text>
        </VStack>
        <Link className="bandlink" href="./privacy/wolha.html" type="inherit">Privacy policy</Link>
      </VStack>
    </Reveal>
  );
}

function Apps() {
  return (
    <VStack gap={6} paddingBlock={10} id="apps">
      <Heading level={2} type="display-2">Our apps</Heading>
      <VStack gap={4}>
        <Mimamo />
        <Grid width="100%" columns={{minWidth: 320, repeat: 'fit'}} gap={4}>
          <Evencheck />
          <Wolha />
        </Grid>
      </VStack>
    </VStack>
  );
}

function About() {
  const items = [
    ['One job per app', 'Each app has a single purpose and a screen you can understand in a few seconds.'],
    ['Your records, your phone', 'Mimamo and Evencheck work without an account and keep your records on your device.'],
    ['Honest about limits', 'Mimamo and Evencheck are record-keeping tools. They do not give medical or financial advice.'],
  ];
  return (
    <VStack gap={8} paddingBlock={10} id="about" maxWidth={820}>
      <VStack gap={4}>
        <Heading level={2} type="display-2">About 93studio</Heading>
        <Text type="large" color="secondary" textWrap="pretty">
          93studio is a one-person studio based in Seoul, Korea. We design and build every app ourselves,
          from the first sketch to the store listing.
        </Text>
      </VStack>
      <VStack gap={0}>
        {items.map(([title, body], i) => (
          <Reveal key={title} delay={i * 90}>
            <Divider />
            <VStack paddingBlock={5}>
              <Grid width="100%" columns={{minWidth: 240, repeat: 'fit'}} gap={3}>
                <Heading level={3}>{title}</Heading>
                <Text color="secondary" textWrap="pretty">{body}</Text>
              </Grid>
            </VStack>
          </Reveal>
        ))}
        <Divider />
      </VStack>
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
        <Text size="xsm" color="secondary">© 2026 93studio. All rights reserved.</Text>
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
            <About />
            <Contact />
          </LayoutContent>
        }
      />
    </>
  );
}

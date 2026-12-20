import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {Reveal} from './motion';
import {Logo} from './Logo';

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
          <Text className="sub" color="inherit" textWrap="pretty">Record temperatures, symptoms and doses for each family member.</Text>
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

function Flickward() {
  return (
    <Reveal className="band band-flickward" id="flickward">
      <VStack padding={8}><Grid width="100%" columns={{minWidth: 300, repeat: 'fit'}} gap={6} align="center">
        <VStack gap={5}>
          <AppHeader name="flickward" />
          <VStack gap={2}>
            <Heading level={3} type="display-3" color="inherit">FlickWard</Heading>
            <Text type="large" color="inherit" textWrap="balance">
              A kana flick typing defense game.
            </Text>
          </VStack>
          <Text className="sub" color="inherit" textWrap="pretty">Flick Japanese kana to banish swarms of yokai. Free with ads, for players who already read hiragana.</Text>
          <HStack gap={4}>
            <Link className="bandlink" href="./privacy/flickward.html" type="inherit">Privacy policy</Link>
            <Link className="bandlink" href="./licenses/flickward.html" type="inherit">Licenses</Link>
          </HStack>
        </VStack>
        <HStack hAlign="center">
          <div className="phone phone-flickward">
            <img src="./assets/flickward-play.jpg" alt="FlickWard gameplay: a fox faces yokai swarms labeled with kana words above a 12-key flick keyboard" width={720} height={1320} loading="lazy" />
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
              A checkbook register.
            </Text>
          </VStack>
          <Text className="sub" color="inherit" textWrap="pretty">Log checks and deposits and reconcile them against your bank statement.</Text>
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
              A daily Saju reading app.
            </Text>
          </VStack>
          <Text className="sub" color="inherit" textWrap="pretty">Daily and weekly readings based on your birth date. Available in Korean.</Text>
        </VStack>
        <Link className="bandlink" href="./privacy/wolha.html" type="inherit">Privacy policy</Link>
      </VStack>
    </Reveal>
  );
}

function Lastx() {
  return (
    <Reveal className="band band-lastx" id="lastx" delay={240}>
      <VStack gap={6} padding={8} justify="between" height="100%">
        <VStack gap={5}>
          <AppHeader name="lastx" />
          <VStack gap={2}>
            <Heading level={3} type="display-3" color="inherit">LASTx</Heading>
            <Text type="large" color="inherit" textWrap="balance">
              An RPN financial and scientific calculator.
            </Text>
          </VStack>
          <Text className="sub" color="inherit" textWrap="pretty">TVM, amortization, NPV and IRR on a four-level stack. Pay once, no ads.</Text>
        </VStack>
        <Link className="bandlink" href="./privacy/lastx.html" type="inherit">Privacy policy</Link>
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
        <Flickward />
        <Grid width="100%" columns={{minWidth: 320, repeat: 'fit'}} gap={4}>
          <Evencheck />
          <Wolha />
          <Lastx />
        </Grid>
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
            <Contact />
          </LayoutContent>
        }
      />
    </>
  );
}

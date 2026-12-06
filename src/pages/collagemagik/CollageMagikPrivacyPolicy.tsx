import { Link } from "wouter";
import { A, APP_NAME, B, BASE, H2, LegalPage, List, Mail, P } from "./CollageMagikLayout";

const link = "text-indigo-500 dark:text-indigo-400 hover:underline";

export default function CollageMagikPrivacyPolicy() {
  return (
    <LegalPage
      title={`${APP_NAME} Privacy Policy`}
      path={`${BASE}/privacy-policy`}
      intro={
        <>
          {APP_NAME} (&quot;we&quot;, &quot;us&quot;) is an iPhone and iPad app that turns your photos and videos into
          collages. It is free with ads, has an optional paid <B>Pro</B> upgrade that removes them, and needs no account.{" "}
          <B>We do not collect, receive or store your photos, videos, music or collages.</B> The app does use services from{" "}
          <B>Google</B> and <B>Meta</B> to show ads, measure how people find and use the app, and send notifications. This
          page explains what stays on your device, what those services receive, and the choices you have.
        </>
      }
    >
      <H2>The short version</H2>
      <List>
        <li>No account, no sign-in, no email address, no phone number.</li>
        <li>Your photos, videos and music are used only on your device, to build and export your collage. They are never uploaded to us, to Google, to Meta or to anyone else.</li>
        <li>The free app shows ads from <B>Google AdMob</B>: a small banner, and a full-screen ad after you export.</li>
        <li><B>Google Analytics for Firebase</B> and the <B>Meta (Facebook) SDK</B> tell us whether our ads lead to people installing and using the app. We record a few actions, such as exporting or saving a collage, never what is in it.</li>
        <li>The app asks Apple&apos;s tracking question when it starts. In the EU, UK and Switzerland, Google&apos;s consent message is shown first.</li>
        <li>Your designs and exports are kept in <B>My Library</B> inside the app, on your device only.</li>
      </List>

      <H2>What the app works with, on your device</H2>
      <List>
        <li>
          <B>Photos and videos you choose.</B> You pick them with Apple&apos;s photo picker or the Files app. The app can
          only see the items you choose, never the rest of your photo library. While you work, the app keeps
          temporary working copies in its own private storage so it can preview and export them. These copies are
          cleared the next time the app starts, and when you delete your data.
        </li>
        <li>
          <B>Music you choose.</B> If you add background music, you pick an audio file from the Files app. It is used
          only to build your collage and is handled like your photos and videos.
        </li>
        <li>
          <B>Drafts.</B> The designs you work on are saved on your device, with copies of the photos, videos and music
          they use, so you can come back to them. They are never sent to us.
        </li>
        <li>
          <B>My Library.</B> When you export a collage, a copy of the finished video or picture, and a small preview
          image, are saved in the app&apos;s private storage on your device so you can find it again. Nothing is
          synced to a server. You can delete any draft or collage from My Library whenever you like.
        </li>
      </List>

      <H2>Permissions the app asks for</H2>
      <List>
        <li>
          <B>Add to your photo library</B> (add-only), when you tap <B>Save to Photos</B>. This lets the app save a
          finished collage into Photos. It does not let the app read, list or change the pictures already there.
        </li>
        <li>
          <B>Files access</B> only for the specific files you choose in the Files picker.
        </li>
        <li>
          <B>Tracking</B> (Apple&apos;s &quot;Allow App to Track&quot; prompt), asked once when the app starts. If you
          allow it, Google, Meta and their partners can use your device&apos;s advertising identifier to personalise and
          measure ads. If you say no, the app works the same and you may still see ads.
        </li>
        <li>
          <B>Notifications.</B> The app can send occasional news and updates. At first they arrive quietly in Notification
          Centre, and after an export it asks once whether to allow banners. You can turn them off in Settings.
        </li>
        <li>
          The app does not use your camera, microphone, location services, contacts, calendar or health data.
        </li>
      </List>

      <H2>Advertising</H2>
      <P>
        The free app shows ads from <A href="https://admob.google.com/home/">Google AdMob</A>: a small banner above the
        tool bar, ads among the template cards, and a full-screen ad after an export. Ads never cover your collage while you edit. Buying Pro removes
        them.
      </P>
      <P>When the ad service runs, it collects and uses data from your device, which may include:</P>
      <List>
        <li>your device&apos;s <B>advertising identifier</B> (IDFA), only if you allowed tracking, and other device and app identifiers;</li>
        <li>your <B>IP address</B> and the approximate location derived from it, device model, iOS version, language and similar technical information;</li>
        <li><B>advertising data</B>: which ads were requested, shown, clicked or closed, and ad performance;</li>
        <li><B>how you interact with the app and its ads</B>, and <B>crash and performance data</B>.</li>
      </List>
      <P>
        Google uses this to choose, show, measure and protect ads. See the{" "}
        <A href="https://policies.google.com/privacy">Google Privacy Policy</A> and{" "}
        <A href="https://policies.google.com/technologies/partner-sites">how Google uses data from apps that use its services</A>.{" "}
        <B>Your photos, videos, music and collages are never given to Google or to any advertiser.</B> If you tap an ad,
        you leave {APP_NAME} and the advertiser&apos;s app or website applies its own privacy practices.
      </P>

      <H2>Measuring installs and use</H2>
      <P>
        We advertise {APP_NAME} on other apps and sites, and need to know whether that works and whether the app is useful.
        Pro removes ads; this measurement works the same with Pro.
      </P>
      <List>
        <li>
          <B>Google Analytics for Firebase</B> records that the app was installed, opened and updated, how long it is used,
          and technical information such as device model, iOS version, language, country or region and a random identifier
          for the app on your device. The app also records a few actions: that a collage was <B>exported</B> or{" "}
          <B>saved to Photos</B> (and whether it was a video, a picture or a carousel), that the <B>Pro page</B> was opened,
          and that you bought <B>Pro</B> (the product, price and currency). Some of these start with newer versions of the app.
        </li>
        <li>
          <B>Meta (Facebook) SDK.</B> It tells Meta that the app was installed and opened, with device and app
          information, so we can measure our ads on Facebook and Instagram. Meta handles this under its{" "}
          <A href="https://www.facebook.com/privacy/policy/">Privacy Policy</A>.
        </li>
        <li>
          These tools receive your device&apos;s advertising identifier only if you allowed tracking. Apple&apos;s own
          privacy-preserving ad measurement may also report that an ad led to an install.
        </li>
      </List>
      <P>
        We link Google Analytics to Google Ads, so these records can be used to measure and improve our advertising. We
        see them as reports about how the app is used. They do not include your name or contact details, and never your
        photos, videos, music, captions or file names.
      </P>

      <H2>Notifications</H2>
      <P>
        Notifications are sent with <A href="https://firebase.google.com/support/privacy">Firebase Cloud Messaging</A> (Google)
        through Apple&apos;s push service. Google receives a push token and an identifier for the app on your device so
        that a message can be delivered. We do not link them to your name.
      </P>

      <H2>Buying Pro</H2>
      <P>
        Pro is bought through Apple, which handles the payment. We never see your card or Apple Account details. The app
        checks on your device what you have bought, and records the purchase in Google Analytics as described above.
      </P>

      <H2>Your choices</H2>
      <List>
        <li>
          <B>Tracking.</B> Change your answer at any time in iPhone <B>Settings → Privacy &amp; Security → Tracking</B>.
        </li>
        <li>
          <B>EU, UK and Switzerland.</B> Google&apos;s consent message asks about ads before any are requested. You can
          reopen it in the app under <B>About &amp; Privacy → Ad privacy choices</B>.
        </li>
        <li>
          <B>Notifications.</B> Turn them off in iPhone <B>Settings → Notifications</B>.
        </li>
        <li>
          <B>Ads in other places.</B> Manage Google ads in <A href="https://myadcenter.google.com/">My Ad Center</A>, and
          Meta ads in your Meta account&apos;s ad preferences.
        </li>
        <li>
          <B>No ads.</B> Buy Pro.
        </li>
      </List>
      <P>
        If you live in a place where the law treats sharing an advertising identifier for advertising as a &quot;sale&quot; or
        &quot;sharing&quot; of personal information (for example some US states), you can opt out by not allowing tracking, as
        above. We do not sell your personal information for money.
      </P>

      <H2>Sharing is your choice</H2>
      <P>
        The <B>Share</B> button opens the standard iPhone share sheet. If you send a collage to Instagram, Messages,
        AirDrop, Mail or any other app, that app receives it under its own privacy policy. We never receive it.
      </P>

      <H2>Internet</H2>
      <P>
        Building, editing and exporting collages happens on your device and works without a connection. The app goes
        online for the ads, measurement and notifications described above, for Pro purchases through Apple, and to ask
        Apple whether a newer version is on the App Store (it sends the app&apos;s App Store ID and your store country).
        The privacy policy, terms and support links open in your web browser.
      </P>

      <H2>Information from Apple</H2>
      <P>
        If you have chosen to share analytics with app developers in your iPhone&apos;s settings, Apple may give us
        aggregated, anonymous crash and usage statistics through App Store Connect. We cannot identify you from them.
        Apple handles that data under its own privacy policy.
      </P>

      <H2>Backups</H2>
      <P>
        Like other apps&apos; files, the contents of My Library may be included in your iPhone backup (iCloud Backup or
        a backup on your computer). That backup is created and controlled by you and Apple, not by us.
      </P>

      <H2>Keeping your data and deleting it</H2>
      <P>
        Drafts and exports stay on your device until you remove them. You can delete a single draft or collage from My
        Library. <B>About &amp; Privacy → Delete all my data</B> removes every exported collage and clears the editor;
        saved drafts are deleted from My Library. Deleting the app removes everything it stored on your device. Data that
        Google or Meta have already received is kept by them under their own policies and retention settings; write to{" "}
        <Mail /> to ask us to delete what we control in Google Analytics. Collages you saved to the Photos app belong to
        your photo library and are deleted from there. See{" "}
        <Link href={`${BASE}/account-deletion`} className={link}>
          how to delete your data
        </Link>
        .
      </P>

      <H2>Children</H2>
      <P>
        {APP_NAME} is not directed at children under 13 (or the age of digital consent where you live), and we do not
        knowingly collect personal information from children. The app has no accounts or chat. If you are a parent, choose{" "}
        <B>Ask App Not to Track</B> in Apple&apos;s prompt.
      </P>

      <H2>Your rights</H2>
      <P>
        Laws such as the GDPR, the UK GDPR, the California Consumer Privacy Act and India&apos;s Digital Personal Data
        Protection Act give you rights to access, correct and delete personal data a company holds about you, and to object
        to or withdraw consent for its use. We keep no account for you; the usage data described above is tied to random
        identifiers, not your name. To use your rights, write to <Mail />, and use Google&apos;s and Meta&apos;s own tools
        for the data they hold. You also have the right to complain to your data protection authority.
      </P>

      <H2>This website</H2>
      <P>
        This policy covers the {APP_NAME} app. The axpocreation.com website, including these pages, is covered by our{" "}
        <Link href="/privacy-policy" className={link}>
          website Privacy Policy
        </Link>
        , which explains how the site handles cookies and advertising.
      </P>

      <H2>Changes to this policy</H2>
      <P>
        If the app changes how it handles data (for example by changing a service it uses), we will update this page and its effective
        date, describe the change in the app&apos;s release notes before it takes effect, and ask for your choice again where the law or
        Apple requires it.
      </P>

      <H2>Contact</H2>
      <P>
        Ashish Debnath, AxpoCreation, Bengaluru, Karnataka, India. Email: <Mail />.
      </P>
    </LegalPage>
  );
}

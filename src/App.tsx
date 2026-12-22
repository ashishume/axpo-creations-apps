import { Router as WouterRouter, Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Journey from "@/pages/Journey";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Products from "@/pages/Products";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import Copyright from "@/pages/Copyright";
import DeleteAccount from "@/pages/DeleteAccount";
import Open from "@/pages/Open";
import ExpenseTrackerApp from "@/pages/ExpenseTrackerApp";
import DownloadApp from "@/pages/DownloadApp";
import VioraPrivacyPolicy from "@/pages/VioraPrivacyPolicy";
import VioraAccountDeletion from "@/pages/VioraAccountDeletion";
import AxpoFitnessPrivacyPolicy from "@/pages/axpo-fitness/AxpoFitnessPrivacyPolicy";
import AxpoFitnessTerms from "@/pages/axpo-fitness/AxpoFitnessTerms";
import AxpoFitnessAccountDeletion from "@/pages/axpo-fitness/AxpoFitnessAccountDeletion";
import AxpoFitnessSupport from "@/pages/axpo-fitness/AxpoFitnessSupport";
import AppGuide from "@/pages/AppGuide";
import { APP_GUIDES } from "@/seo/apps";
import AxpoFitnessLanding from "@/pages/axpo-fitness/AxpoFitnessLanding";
import AxpoFitnessExercise from "@/pages/axpo-fitness/AxpoFitnessExercise";
import CollageMagikLanding from "@/pages/collagemagik/CollageMagikLanding";
import CollageMagikPrivacyPolicy from "@/pages/collagemagik/CollageMagikPrivacyPolicy";
import CollageMagikTerms from "@/pages/collagemagik/CollageMagikTerms";
import CollageMagikAccountDeletion from "@/pages/collagemagik/CollageMagikAccountDeletion";
import CollageMagikSupport from "@/pages/collagemagik/CollageMagikSupport";
import { SiteMotion } from "@/components/motion/SiteMotion";

function Router({ prerendered }: { prerendered: boolean }) {
  const [location] = useLocation();
  if (location === "/journey" || location === "/journey/") return <Journey />;

  return (
    <SiteMotion routeKey={location} skipInitialAnimation={prerendered}>
      <Switch location={location}>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/products" component={Products} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-of-service" component={TermsOfService} />
        <Route path="/copyright" component={Copyright} />
        <Route path="/delete-account" component={DeleteAccount} />
        {/* Multi-segment paths: /open/family/invite/:token, /open/lend/contact/:id, etc. */}
        <Route path="/open/*" component={Open} />
        <Route path="/open" component={Open} />
        <Route path="/expense-tracker-app" component={ExpenseTrackerApp} />
        <Route path="/axpo" component={DownloadApp} />
        <Route path="/download" component={DownloadApp} />
        <Route path="/viora/privacy-policy" component={VioraPrivacyPolicy} />
        <Route path="/viora/account-deletion" component={VioraAccountDeletion} />
        {APP_GUIDES.map((guide) => (
          <Route key={guide.path} path={guide.path}>
            <AppGuide guide={guide} />
          </Route>
        ))}
        <Route path="/axpo-fitness" component={AxpoFitnessLanding} />
        {/* AxpoFitness (iOS and Android apps link to these). */}
        <Route path="/axpo-fitness/privacy-policy" component={AxpoFitnessPrivacyPolicy} />
        <Route path="/axpo-fitness/terms-of-service" component={AxpoFitnessTerms} />
        <Route path="/axpo-fitness/account-deletion" component={AxpoFitnessAccountDeletion} />
        <Route path="/axpo-fitness/support" component={AxpoFitnessSupport} />
        {/* CollageMagik (iPhone app and its App Store listing link to these). */}
        <Route path="/collagemagik" component={CollageMagikLanding} />
        <Route path="/collagemagik/privacy-policy" component={CollageMagikPrivacyPolicy} />
        <Route path="/collagemagik/terms-of-service" component={CollageMagikTerms} />
        <Route path="/collagemagik/account-deletion" component={CollageMagikAccountDeletion} />
        <Route path="/collagemagik/support" component={CollageMagikSupport} />
        {/* Shared exercise videos from the apps (they open the app when it is installed). */}
        <Route path="/axpo-fitness/exercise/:videoId" component={AxpoFitnessExercise} />
        <Route component={NotFound} />
      </Switch>
    </SiteMotion>
  );
}

type AppProps = {
  /** Path to render on the server (scripts/prerender.mjs). */
  ssrPath?: string;
  /** True when the HTML was pre-rendered: the first page is already on screen, so it is not faded in. */
  prerendered?: boolean;
};

function App({ ssrPath, prerendered = false }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <WouterRouter ssrPath={ssrPath}>
          <Router prerendered={prerendered} />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

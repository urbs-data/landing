import Accessibility from "embla-carousel-accessibility";
import AutoScroll from "embla-carousel-auto-scroll";
import ClassNames from "embla-carousel-class-names";
import Ssr from "embla-carousel-ssr";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { ExternalLinkIcon } from "lucide-react";
import * as React from "react";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "#/components/ui/carousel";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "#/components/ui/hover-card";
import { m } from "#/paraglide/messages";
import { getLandingAnchors } from "../lib/anchors";
import { SectionKicker } from "./section-kicker";

function getCompanies() {
  return [
    {
      name: "Cahpsa",
      src: "/assets/companies/cahpsa.svg",
      aspectRatio: 796 / 200,
      sector: m.company_cahpsa_sector(),
      location: m.company_cahpsa_location(),
      detail: m.company_cahpsa_detail(),
      website: "https://cahpsa.com.py/",
    },
    {
      name: "CIGRA",
      src: "/assets/companies/cigra.svg",
      aspectRatio: 474 / 134,
      sector: m.company_cigra_sector(),
      location: m.company_cigra_location(),
      detail: m.company_cigra_detail(),
      website: "https://cigra.com.ar",
    },
    {
      name: "Byontek",
      src: "/assets/companies/byontek.svg",
      aspectRatio: 665 / 200,
      sector: m.company_byontek_sector(),
      location: m.company_byontek_location(),
      detail: m.company_byontek_detail(),
      website: "https://byontek.com",
    },
    {
      name: "Credito Argentino",
      src: "/assets/companies/credito-argentino.svg",
      aspectRatio: 685 / 200,
      sector: m.company_credito_argentino_sector(),
      location: m.company_credito_argentino_location(),
      detail: m.company_credito_argentino_detail(),
      website: "https://www.creditoargentino.com.ar",
    },
    {
      name: "4Plus",
      src: "/assets/companies/4plus.svg",
      aspectRatio: 499 / 200,
      sector: m.company_fourplus_sector(),
      location: m.company_fourplus_location(),
      detail: m.company_fourplus_detail(),
      website: "https://grupocuatroplus.com/",
    },
    {
      name: "MacroAgro",
      src: "/assets/companies/macroagro.svg",
      aspectRatio: 1072 / 200,
      sector: m.company_macroagro_sector(),
      location: m.company_macroagro_location(),
      detail: m.company_macroagro_detail(),
      website: "https://www.macroagro.com.ar",
    },
    {
      name: "LBO",
      src: "/assets/companies/lbo.svg",
      aspectRatio: 416 / 200,
      sector: m.company_lbo_sector(),
      location: m.company_lbo_location(),
      detail: m.company_lbo_detail(),
      website: "https://lbo.com.ar/",
    },
    {
      name: "Nexo",
      src: "/assets/companies/nexo.svg",
      aspectRatio: 569 / 200,
      sector: m.company_nexo_sector(),
      location: m.company_nexo_location(),
      detail: m.company_nexo_detail(),
      website: "https://nexo.solutions/",
    },
    {
      name: "Corteva",
      src: "/assets/companies/corteva.svg",
      aspectRatio: 1012 / 200,
      sector: m.company_corteva_sector(),
      location: m.company_corteva_location(),
      detail: m.company_corteva_detail(),
      website: "https://www.corteva.com.ar",
    },
    {
      name: "Hemisphere",
      src: "/assets/companies/hemisphere.svg",
      aspectRatio: 1021 / 200,
      sector: m.company_hemisphere_sector(),
      location: m.company_hemisphere_location(),
      detail: m.company_hemisphere_detail(),
      website: "https://hemibrands.com/",
    },
    {
      name: "Rosental",
      src: "/assets/companies/rosental.svg",
      aspectRatio: 545 / 200,
      sector: m.company_rosental_sector(),
      location: m.company_rosental_location(),
      detail: m.company_rosental_detail(),
      website: "https://www.rosental.com/",
    },
    {
      name: "On City",
      src: "/assets/companies/on-city.svg",
      aspectRatio: 740 / 633,
      sector: m.company_on_city_sector(),
      location: m.company_on_city_location(),
      detail: m.company_on_city_detail(),
      website: "https://www.oncity.com/",
    },
    {
      name: "Nutrex",
      src: "/assets/companies/nutrex.svg",
      aspectRatio: 316 / 86,
      sector: m.company_nutrex_sector(),
      location: m.company_nutrex_location(),
      detail: m.company_nutrex_detail(),
      website: "https://nutrexinc.com/es/",
    },
    {
      name: "Campo Simple",
      src: "/assets/companies/campo-simple.svg",
      aspectRatio: 210 / 41,
      sector: m.company_campo_simple_sector(),
      location: m.company_campo_simple_location(),
      detail: m.company_campo_simple_detail(),
      website: "https://www.camposimple.com.ar/default/",
    },
  ];
}

export function TrustedCompanies() {
  const { ids } = getLandingAnchors();
  const companies = getCompanies();
  const [api, setApi] = React.useState<CarouselApi>();
  const [activeCompanyCard, setActiveCompanyCard] = React.useState<
    string | null
  >(null);
  const interactionStateRef = React.useRef({
    isMouseOver: false,
    isPointerDown: false,
  });
  const activeCompanyCardRef = React.useRef<string | null>(null);
  const touchTapRef = React.useRef<{
    companyName: string;
    pointerId: number;
    x: number;
    y: number;
  } | null>(null);
  const plugins = React.useMemo(() => {
    const companyNames = getCompanies().map((company) => company.name);

    return [
      Accessibility({
        carouselAriaLabel: m.clients_kicker(),
        slideAriaLabel: (
          _hasGroupedSlides,
          firstSlideIndex,
          _lastSlideIndex,
          totalSlides,
        ) =>
          `${companyNames[firstSlideIndex] ?? m.clients_slide_fallback()} ${firstSlideIndex + 1} / ${totalSlides}`,
      }),
      AutoScroll({
        speed: 0.7,
        startDelay: 0,
        defaultInteraction: false,
        // Embla evaluates breakpoints with matchMedia, so this stays SSR-safe
        // and reacts if the preference changes while the page is open.
        breakpoints: {
          "(prefers-reduced-motion: reduce)": { active: false },
        },
      }),
      // Default classes; the slides read `is-in-view` for their opacity.
      ClassNames(),
      WheelGesturesPlugin({ forceWheelAxis: "x" }),
      Ssr(),
    ];
  }, []);

  const updateCompanyCardOpen = React.useCallback(
    (companyName: string, open: boolean) => {
      setActiveCompanyCard((current) => {
        if (open) return companyName;
        return current === companyName ? null : current;
      });
    },
    [],
  );

  const playAutoScrollIfIdle = React.useCallback(
    (startDelay = 250) => {
      const autoScroll = api?.plugins().autoScroll;
      if (!autoScroll) return;

      const { isMouseOver, isPointerDown } = interactionStateRef.current;
      if (
        !isMouseOver &&
        !isPointerDown &&
        activeCompanyCardRef.current === null
      ) {
        autoScroll.play(startDelay);
      }
    },
    [api],
  );

  React.useEffect(() => {
    activeCompanyCardRef.current = activeCompanyCard;

    const autoScroll = api?.plugins().autoScroll;
    if (!autoScroll) return;

    if (activeCompanyCard !== null) {
      autoScroll.stop();
      return;
    }

    playAutoScrollIfIdle();
  }, [activeCompanyCard, api, playAutoScrollIfIdle]);

  React.useEffect(() => {
    if (!api) return;

    const onReInit = () => {
      playAutoScrollIfIdle();
    };

    api.on("reinit", onReInit);

    return () => {
      api.off("reinit", onReInit);
    };
  }, [api, playAutoScrollIfIdle]);

  React.useEffect(() => {
    if (!api) return;

    const autoScroll = api.plugins().autoScroll;
    if (!autoScroll) return;

    const onAutoScrollInteraction = (
      _api: typeof api,
      event: Parameters<
        Parameters<typeof api.on<"autoscroll:interaction">>[1]
      >[1],
    ) => {
      const { interaction, isMouseOver, isPointerDown } = event.detail;
      interactionStateRef.current = { isMouseOver, isPointerDown };

      if (
        interaction === "mouseenter" ||
        interaction === "pointerdown" ||
        interaction === "slidefocus"
      ) {
        autoScroll.stop();
        return;
      }

      playAutoScrollIfIdle();
    };

    api.on("autoscroll:interaction", onAutoScrollInteraction);

    return () => {
      api.off("autoscroll:interaction", onAutoScrollInteraction);
    };
  }, [api, playAutoScrollIfIdle]);

  const handleCompanyPointerDown = React.useCallback(
    (companyName: string, event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse") return;

      touchTapRef.current = {
        companyName,
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
      };
    },
    [],
  );

  const handleCompanyPointerUp = React.useCallback(
    (companyName: string, event: React.PointerEvent<HTMLElement>) => {
      const tap = touchTapRef.current;
      touchTapRef.current = null;

      if (
        event.pointerType === "mouse" ||
        !tap ||
        tap.companyName !== companyName ||
        tap.pointerId !== event.pointerId
      ) {
        return;
      }

      const movementX = event.clientX - tap.x;
      const movementY = event.clientY - tap.y;
      const movedPastTapThreshold = Math.hypot(movementX, movementY) > 8;

      if (movedPastTapThreshold) return;

      event.preventDefault();
      interactionStateRef.current.isPointerDown = false;
      setActiveCompanyCard((current) =>
        current === companyName ? null : companyName,
      );
    },
    [],
  );

  const handleCompanyPointerCancel = React.useCallback(() => {
    touchTapRef.current = null;
    interactionStateRef.current.isPointerDown = false;
    playAutoScrollIfIdle();
  }, [playAutoScrollIfIdle]);

  return (
    <section id={ids.clients} className="border-b border-border py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionKicker className="text-center">
          {m.clients_kicker()}
        </SectionKicker>

        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            containScroll: false,
            dragFree: true,
            loop: true,
          }}
          plugins={plugins}
          className="relative mt-8 overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-12 before:bg-linear-to-r before:from-background before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-12 after:bg-linear-to-l after:from-background after:to-transparent sm:before:w-24 sm:after:w-24"
        >
          <CarouselContent className="ml-0">
            {companies.map((company) => (
              <CarouselItem
                key={company.name}
                className="flex h-16 basis-auto items-center justify-center pl-0 opacity-60 transition-opacity duration-300 sm:h-20 [&.is-in-view]:opacity-80"
              >
                <HoverCard
                  open={activeCompanyCard === company.name}
                  onOpenChange={(open) =>
                    updateCompanyCardOpen(company.name, open)
                  }
                >
                  <HoverCardTrigger
                    delay={140}
                    closeDelay={80}
                    aria-label={company.name}
                    className="flex h-full items-center justify-center rounded-md px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:px-8"
                    onPointerDown={(event) =>
                      handleCompanyPointerDown(company.name, event)
                    }
                    onPointerUp={(event) =>
                      handleCompanyPointerUp(company.name, event)
                    }
                    onPointerCancel={handleCompanyPointerCancel}
                    render={<button type="button" />}
                  >
                    <span
                      aria-hidden="true"
                      className="h-10 max-w-36 bg-current text-foreground sm:h-12 sm:max-w-48"
                      style={{
                        aspectRatio: company.aspectRatio,
                        mask: `url(${company.src}) center / contain no-repeat`,
                        WebkitMask: `url(${company.src}) center / contain no-repeat`,
                      }}
                    />
                  </HoverCardTrigger>
                  <HoverCardContent
                    side="top"
                    sideOffset={0}
                    className="w-72 rounded-md border border-border bg-popover p-4 text-left shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-popover-foreground">
                          {company.name}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {company.sector}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-sm border border-border bg-card px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                        {company.location}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {company.detail}
                    </p>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      {m.company_card_website()}
                      <ExternalLinkIcon className="size-3.5" />
                    </a>
                  </HoverCardContent>
                </HoverCard>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

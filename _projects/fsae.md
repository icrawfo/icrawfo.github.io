---
layout: entry
type: project
order: 1
title: Formula SAE chassis
featured: true
role: Chassis Lead
org: Anteater Formula Racing
dates: May 2025 &ndash; Present
location: Irvine, CA &middot; 45-member team, 6-person chassis subteam
tagline: >-
  I lead chassis design, FEA validation, and manufacturing for UC Irvine's
  Formula SAE team, and build much of the brakes and powertrain hardware too.
card_alt: The bare welded chassis from last season on the fixture table
card_image: /assets/images/fsae-chassis-fixture.jpg
hero_alt: The Anteater Formula Racing team lifting car 54 at FSAE Michigan
hero_image: /assets/images/fsae-team-car-lift.jpg
stats:
  - value: "59.6 lb"
    label: Welded chassis weight, no tabs
  - value: "1,473"
    label: ft&middot;lbf/deg torsional rigidity in FEA, up 43% vs last season
  - value: "10 days"
    label: From SES opening to submission, the team's earliest approval
  - value: "51st"
    label: Overall at FSAE Michigan last season
deck:
  title: Chassis critical design review
  subtitle: >-
    The full 54-slide Critical Design Review for the 2026&ndash;27 chassis
    (Spectre), October 2026 &mdash; design targets, FEA setup, every trade
    study, and the manufacturing plan. Use the arrows, your keyboard, or swipe
    to page through it.
  path: /assets/decks/chassis-cdr/
  count: 54
  pdf: /assets/files/AFR_Chassis_Critical_Design_Review_2026.pdf
gallery:
  - image: /assets/images/fsae-spectre-garage-wide.jpg
    caption: >-
      The 2026&ndash;27 chassis on the fixture table, mid-build.
  - image: /assets/images/fsae-spectre-cad-side.jpg
    caption: >-
      Side view of the Spectre chassis CAD, color-coded by tube group.
  - image: /assets/images/fsae-spectre-engine-fea.jpg
    caption: >-
      ANSYS 1D beam model with the engine approximated as a rigid,
      triangulated structure tied into the new mounts.
  - image: /assets/images/fsae-tr-tester-v1-cad.jpg
    caption: >-
      CAD of the first-generation torsional rigidity tester.
  - image: /assets/images/fsae-cad-model.png
    caption: >-
      CAD model of the chassis, color-coded by tube group &mdash; main frame,
      roll hoops, bracing, and front bulkhead.
  - image: /assets/images/fsae-fixture-build.jpg
    caption: >-
      Building the chassis fixture &mdash; aluminum extrusion towers set up
      around the hardpoint-focused jigging strategy.
  - image: /assets/images/fsae-welding-action.jpg
    caption: >-
      Welding on the fixture table, PPE on and arc visible.
  - image: /assets/images/fsae-ansys-axial-force.png
    caption: >-
      ANSYS Mechanical axial force results under the torsional rigidity
      load case, full chassis contour plot.
  - video: /assets/videos/fsae-engine-test.mp4
    poster: /assets/images/fsae-engine-test-poster.jpg
    caption: >-
      Night engine bench test &mdash; running the powertrain outside the
      chassis before it goes back in the car.
  - image: /assets/images/fsae-cad-header-design.png
    caption: >-
      CAD of the new header design in progress, showing the packaging
      constraints around the engine bay.
  - image: /assets/images/fsae-cad-full-assembly.png
    caption: >-
      Full car assembly in CAD &mdash; chassis, engine, carbon fiber seat,
      and suspension.
  - image: /assets/images/fsae-suspension-parts.jpg
    caption: >-
      Machined aluminum suspension uprights and brackets, fresh off the mill.
  - image: /assets/images/fsae-subassembly-weld.jpg
    caption: >-
      TIG-welding a chassis subassembly in the shop fixture.
  - image: /assets/images/ian-portrait-shop.jpg
    caption: >-
      Ian with the car on the fixture table in the Vehicle Performance
      Engineering Lab.
---

## The program

Anteater Formula Racing is UC Irvine's 45-member Formula SAE team, designing and
building a formula-style race car from scratch every season to compete against
roughly 100 other university teams at FSAE Michigan. Two seasons ago, the team's
chassis weighed 122&nbsp;lb and the car placed 79th overall without completing
the acceleration event. Last season &mdash; my first on the team &mdash; we
rebuilt the chassis in a single year for the first time in the program's
20-year history, brought it down to 92&nbsp;lb with tabs, and finished 51st
overall and 10th in acceleration &mdash; the program's first one-year-build car
to ever make it to competition, pass technical inspection on the first attempt,
and compete in every single event.

## My role

I'm the Chassis Lead, running a 6-person subteam responsible for the frame's
design, analysis, manufacturing, and fixturing. Last season I was the
manufacturing lead on the chassis: I TIG-welded almost the entire frame myself
and built the fixturing used to hold tube geometry through the welding
process. This season, as lead, my focus shifted upstream to the design of the
2026&ndash;27 chassis (Spectre) and the FEA-driven trade studies behind it,
alongside Gavin Hu, who runs FEA and validation for the subteam &mdash; while
still doing the bulk of the shop work across the car: the pedal box,
suspension components, and several powertrain parts.

The chassis went through its Critical Design Review in October 2026. The full
deck is embedded [further down this page](#design-review) if you want every
slide; the highlights are below.

{% include figure.html src="/assets/images/fsae-spectre-cad-iso.jpg" width="1431" height="1083" caption="The 2026&ndash;27 chassis (Spectre) in CAD: 4130 chromoly, 83.2&nbsp;in long, with a 38.5&nbsp;in main hoop and a raised square-tube front bulkhead." %}

## Design targets

Going into this season, the subteam's approach was to build off last year's
design but question every decision in it &mdash; not because it was wrong, but
because nobody could fully explain *why* each choice had been made. That
turned into four concrete targets:

- **Weight:** under 60&nbsp;lb unwelded and under 70&nbsp;lb welded with tabs,
  against 63&nbsp;lb unwelded and 92&nbsp;lb tabbed the season before.
- **Torsional rigidity:** a number we could actually justify (more on that
  below), not a rule of thumb.
- **Packaging:** a properly mounted engine with no bolted member, more room for
  the powertrain team's cooling system, a fuel tank that no longer needed a
  cutout to clear the header, and designing closer to the rollover envelope and
  cockpit template instead of being overly conservative.
- **Schedule:** designed and ordered by mid-October so manufacturing would be
  finished before winter break.

The design came in at 59.8&nbsp;lb in CAD, and the finished frame weighs
59.6&nbsp;lb welded (before tabs). Swapping 1020 DOM steel for 4130 chromoly
did most of the work there: chromoly's higher yield strength let us run thinner
walls while holding the same structural targets.

### Where the torsional rigidity target came from

There's no agreed-upon "ideal" TR for an FSAE chassis &mdash; some teams aim
for 1,500&nbsp;N&middot;m/deg, some 2,000, and a common rule of thumb is
1&nbsp;ft&middot;lbf/deg per pound of car. I wanted a number tied to *our* car,
so I set up a hand calc that treats the chassis as a torsional spring in series
between the front and rear suspension:

- Using the suspension team's spring rates, motion ratios, track widths, and
  anti-roll bar stiffness, I calculated front and rear axle roll stiffness,
  including tire stiffness.
- The chassis only gets twisted when the front and rear suspension work
  *against* each other, so the relevant quantity is their series stiffness.
- Load-transfer efficiency versus chassis stiffness is a diminishing-returns
  curve. Targeting 90% roll load-transfer efficiency gave an ideal TR of about
  1,210&nbsp;ft&middot;lbf/deg.
- We haven't yet been able to physically measure how much stiffness is lost to
  welds and fit-up, so I added a 15&ndash;25% manufacturing allowance. That put
  the design target at **1,425&ndash;1,613&nbsp;ft&middot;lbf/deg**.

Spectre lands at **1,473&nbsp;ft&middot;lbf/deg** in FEA &mdash; inside that
window and 43% stiffer than last season's chassis.

{% include tr-chart.html %}

## Getting the simulation right

The first thing we found when we re-ran last year's model was that its
reported TR was wrong. It had been published as 2,300&nbsp;N&middot;m/deg
(about 1,696&nbsp;ft&middot;lbf/deg); with the setup corrected, the same
chassis comes out at **1,027&nbsp;ft&middot;lbf/deg &mdash; 39% lower**. The
issues were in how the model was built, not the solver:

- Joints were scoped to beam edges using the default axis and origin, which
  inflated stiffness. They're now scoped to vertices at the real pivot points
  with corrected coordinate systems.
- Control-arm joints were modeled as revolute + spherical; they're now
  spherical + universal, with the universals locking steer.
- Mounting tabs were sharing topology with the A-arms, and the rocker, pushrod
  and shock were merged into one body. Tabs now share with the chassis and the
  moving parts are separate.
- The geometry was out of date, and the engine wasn't modeled at all. The model
  now tracks CAD, and the engine is a rigid, fully triangulated beam structure.

We also moved geometry prep from SpaceClaim to Ansys Discovery. Unless noted,
every comparison on this page uses the same corrected setup, so the
percentages are apples to apples.

{% include figure.html src="/assets/images/fsae-spectre-fea-axial.jpg" width="1746" height="1077" caption="Axial force in every member of Spectre under the torsional rigidity load case (ANSYS Mechanical, 1D beam model)." %}

## Design decisions

### Loading the engine as a structural member

The engine mounts had been carried over for several cars: a side-by-side
hanging layout that held the engine in the frame but didn't let it carry any
load, with the engine sitting off-center to the left. Looking at the old
mounts in FEA, the upper tubes were barely loaded while the rearmost lower
tube took most of the force. So we moved to the lower front mounting points,
added new lower differential-carrier mounts (the most heavily loaded node,
an idea we found on one of the team's older cars), and cantilevered the upper
rear diff-carrier mounts. We also re-centered the engine and dropped to
smaller tubing on members that no longer carried load.

The engine's contribution to chassis TR went from 86 to
238&nbsp;ft&middot;lbf/deg &mdash; nearly 2.8&times; &mdash; taking the full
chassis from 1,235&nbsp;ft&middot;lbf/deg without the engine to 1,473 with it.

{% include figure.html src="/assets/images/fsae-spectre-engine-mounts-cad.jpg" width="1050" height="792" caption="The engine packaged in the new mount layout, loaded through the lower front mounts and the differential carrier." %}

### Trade studies

Most of the remaining geometry was decided by running alternatives side by
side in the same model:

- **Upper side-impact member height:** raising it to the upper limit the SES
  allows took TR from 1,227 to 1,503&nbsp;ft&middot;lbf/deg (+22%), because the
  steeper angle sends more load through the bottom rear tubes and into the
  engine instead of stopping at the main hoop.
- **Midsection:** a "tub" X-structure versus a slanted tube from the top of
  the front hoop rearward. The slant was 7.8% stiffer and keeps driver
  visibility, so we kept it.
- **Rocker cross-member supports:** we started this as a triangulation rules
  check and found the support isn't required, but it does add stiffness. Of
  four options, the best stiffness per pound added 6% TR for 0.64&nbsp;lb; full
  triangulation added 10.4% for 1.52&nbsp;lb.
- **Main hoop braces:** design judges told us closer-together braces would take
  lateral load better. Moving them closer was worth +13.7%; a V-shaped brace
  was worth +21.5% but cost a pound and powertrain packaging space, so we
  raised the braces and brought them as close together as packaging allows.

{% include figure.html src="/assets/images/fsae-spectre-mhb-comparison.jpg" width="1536" height="671" caption="Main hoop brace study: original, closer together, and V-shaped. This study used its own setup, so only the percentage changes are comparable." %}

Smaller changes rounded it out: a bent shoulder-harness bar 3.39&nbsp;in
behind the main hoop to move the driver back an inch (partly given back when
the new rules template added a neck), and a three-piece bottom tube instead
of a single five-bend tube &mdash; about a pound lighter, easier to keep
rules-compliant, and free of the 1&deg; tolerance stack-up from CNC bending.

### Front bulkhead

We started the season designing toward a bolted aluminum crossmemberless
front bulkhead &mdash; removing a member the rules require unless you can
prove an equivalent design is just as safe. That proof has to be physical, so
we built a 100&nbsp;mm test article replicating the bulkhead connection point
and loaded it on an Instron. The final design keeps a 0.049&Prime;
crossmember, but carries over the other benefits: the bulkhead moved from
1&Prime; &times; 0.065&Prime; round tube to 1&Prime; &times; 0.049&Prime;
square tube, which is slightly lighter, makes the welded anti-intrusion plate
easier to manufacture, and lets the front wing mount directly to the bulkhead
through welded inserts.

We also raised the bulkhead to the maximum height the impact attenuator
allows (5.75&nbsp;in off the ground). Last year its lowest tube limited the
front wing's clearance; we checked that the car only pitches about 4&deg; at
the required jacking height, so the raised wing should now pass the jacking
test.

{% include figure.html src="/assets/images/fsae-spectre-fbh-raised.jpg" src2="/assets/images/fsae-spectre-front-section-fixture.jpg" landscape="true" caption="Left: the raised front bulkhead and wing clearance in CAD. Right: the front section on the fixture, square-tube bulkhead in the foreground." %}

## Manufacturing

I manufactured and TIG-welded the prior season's chassis start to finish:
92&nbsp;lb with tabs, down from 122&nbsp;lb two seasons earlier, and the
program's first one-year chassis build in 20 years. We hand-notched every tube
on that frame, and it's a big part of why its suspension pickup points
averaged 1.25&nbsp;mm off nominal (6&nbsp;mm at the worst point).

This season the tubes were laser-notched and CNC-bent by outside shops
(OSHCUT and VR3), which gave us accurate lengths, proper copes, and in-plane
bends on the hoops. I changed the fixturing strategy to match. Last year's
fixture held every tube at mid-span; this year's uses aluminum extrusion
towers with 3D-printed tube holders, adds metal mounts where precision
matters most (the engine mounts), and concentrates accuracy at the suspension
hardpoints instead of spreading it thin across the whole frame.

{% include figure.html src="/assets/images/fsae-spectre-fixture-cad.jpg" src2="/assets/images/fsae-spectre-early-build.jpg" landscape="true" caption="The fixture in CAD (left) and the first tubes going into it (right)." %}

Splitting the bottom tube into three pieces meant it could no longer act as
the height datum, so the main hoop, front hoop, and front bulkhead became the
primary reference points. Last year we tried to control hoop height by
clamping the tops of the hoops, and they deflected too much. The plan we
brought to the design review was to pre-weld each hoop's bottom tube and
locate it with machined aluminum grips that control both height and fore-aft
position.

{% include figure.html src="/assets/images/fsae-spectre-welding-hoop.jpg" src2="/assets/images/fsae-spectre-welding-overhead.jpg" caption="TIG-welding the 4130 chromoly frame on the fixture." %}

We finished welding Spectre earlier than any chassis in the team's history,
and our Structural Equivalency Spreadsheet (SES) was approved earlier than
ever too &mdash; we submitted it just 10 days after the submission window
opened.

{% include figure.html src="/assets/images/fsae-spectre-chassis-on-fixture.jpg" width="1800" height="1350" caption="The welded Spectre chassis on the fixture table: 59.6&nbsp;lb before tabs." %}

{% include figure.html src="/assets/images/fsae-spectre-weld-closeup.jpg" src2="/assets/images/fsae-spectre-welding-node.jpg" caption="A finished node on the fixture (left) and welding a cluster where several tubes meet (right)." %}

## Validating torsional rigidity physically

TR shouldn't only be a simulation number &mdash; we want to measure it on the
real car. We built a first-generation tester that applies a controlled twist
to the chassis through a beam at the front and reads the resulting
deflection, which we back-calculate into ft&middot;lbf/deg. It ran into
problems during testing, so it hasn't yet produced a number we trust.

A second-generation tester is designed: more portable, and similar to rigs
other teams have validated. The current blocker is a vehicle scale that's out
of service. The plan is to test both last year's car and Spectre to close the
loop between FEA and reality, which will also replace the 15&ndash;25%
manufacturing allowance in our TR target with a measured number.

{% include figure.html src="/assets/images/fsae-tr-tester-v1-photo.jpg" src2="/assets/images/fsae-tr-tester-v2-cad.jpg" landscape="true" caption="Left: last season's car on the first-generation TR tester. Right: CAD of the second-generation tester." %}

## Beyond the chassis: brakes &amp; powertrain

I manufactured almost the entire pedal box myself, running all of the CNC CAM
programming for it and machining it on the HAAS to &plusmn;0.003&Prime;
press-fit tolerances with zero failed fits. Partway through last season the
team ran into a problem that required a third pedal, so I went back into the
design and modified the pedal box to add one &mdash; a real mid-season
iteration rather than a clean one-shot build.

{% include figure.html src="/assets/images/fsae-cad-pedal-box.png" src2="/assets/images/fsae-pedal-box-mill.jpg" landscape="true" caption="The pedal box in CAD with the mid-season third-pedal revision (left), and on the manual mill for secondary operations after the HAAS cut the press-fit bores (right)." %}

On the powertrain side, I've built all of the mounting systems, 3D-printed
the intake manifold, and manufactured the current exhaust system. We're now
designing an all-new header set, working through real packaging constraints
in the engine bay while trying to improve scavenging for more low-RPM
performance &mdash; that'll be built and welded once the design is locked.

{% include figure.html src="/assets/images/fsae-intake-manifold-closeup.jpg" src2="/assets/images/fsae-exhaust-system.jpg" landscape="true" caption="The 3D-printed intake manifold on the engine (left) and the exhaust system I manufactured (right)." %}

## How I lead the team

Leading chassis is different from leading most other FSAE subteams, because
the chassis is fundamentally one connected structure rather than a set of
separable parts &mdash; you can't just hand someone "a component" the way a
suspension or aero lead can. Instead I run it more as a collective: each
member takes ownership of a region &mdash; front-end geometry, mid-section
geometry, and so on &mdash; and runs their own analysis and design reviews on
it. What I actually care about isn't the fine detail of any one person's
design; it's whether they can tell me *why* one geometry outperforms another
and how that reasoning should shape the master chassis. We back that up with
weekly meetings and dedicated work sessions to keep design and manufacturing
moving together instead of design finishing months before anyone picks up a
grinder.

{% include figure.html src="/assets/images/fsae-spectre-team-fixture.jpg" src2="/assets/images/fsae-spectre-welding-through-fixture.jpg" caption="The team with the frame on the fixture (left), and welding through the fixture towers (right)." %}

### Current research: bonding carbon fiber to steel tubing

Beyond this season's chassis, I'm leading research into bonding carbon fiber
to the steel chassis tubing, with the goal of pushing torsional rigidity
higher than an all-steel tube frame can achieve on its own &mdash; the carbon
fiber would reinforce the tube walls rather than replace them, adding
stiffness without the cost and manufacturing overhaul of a full composite
monocoque. This is early-stage research only: we're still working through
bonding method and surface prep (adhesive selection, steel surface treatment,
layup approach) and nothing has been implemented on an actual chassis yet.

## Results &amp; what's next

The prior season's chassis helped move the team from 79th overall (no
acceleration run) to 51st overall and 10th in acceleration at FSAE Michigan
&mdash; on top of being 30&nbsp;lb lighter than the chassis two seasons before
it.

{% include figure.html src="/assets/images/fsae-on-track.jpg" src2="/assets/images/fsae-paddock-crowd.jpg" landscape="true" caption="Last season's car on track (left) and rolling out through the paddock (right) at FSAE Michigan." %}

This season's chassis is fully welded at 59.6&nbsp;lb (before tabs), with
1,473&nbsp;ft&middot;lbf/deg of torsional rigidity in FEA &mdash; the earliest
a chassis has ever been finished on this team. Next up are tabs, the
second-generation TR tester, and getting Spectre on track.

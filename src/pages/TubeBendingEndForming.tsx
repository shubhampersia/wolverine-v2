import { Spline, Boxes, Layers, Wrench, Ruler, Gauge, CircleDot, Waves, Hammer, Scissors, Target, ClipboardCheck, Search, FileText, Globe2, Settings } from "lucide-react";
import CapabilityPage, { type CapabilityPageData } from "@/components/CapabilityPage";

const data: CapabilityPageData = {
  path: "/tube-bending-end-forming-services",
  metaTitle: "Tube Bending & End Forming Services | WLVTEC",
  metaDescription:
    "Precision-engineered tube bending and end forming for complex industrial applications, including aluminum tube bending and rotary draw tube bending.",
  breadcrumb: "Tube Bending & End Forming Services",
  eyebrow: "Tube Bending & End Forming",
  h1Line1: "Tube Bending & End Forming",
  h1Line2: "Services",
  subtitle: "Precision-Engineered Tube Bending for Complex Industrial Applications",
  heroParagraphs: [
    "Tube components play an important role in systems that require structural support, fluid transfer, exhaust routing, and equipment integration. Their performance depends on more than material strength. Bend accuracy, dimensional consistency, wall integrity, and end configurations all influence how effectively a component fits and functions within an assembly.",
    "Michigan Manufacturing International (MMI) provides tube bending and end forming solutions for OEMs requiring dependable components manufactured to specific engineering drawings and application requirements. Through our manufacturing network, we support the production of formed tubular components for commercial vehicles, construction equipment, agricultural machinery, and other industrial applications.",
    "Our capabilities include mandrel bending and precision forming processes that help achieve complex geometries while maintaining the functional characteristics of the original tube.",
  ],
  heroCards: [
    { icon: Spline, title: "Mandrel Bending", text: "Complex geometries while maintaining the functional characteristics of the original tube" },
    { icon: Layers, title: "Rotary Draw Bending", text: "Repeatable geometries across production runs" },
    { icon: Wrench, title: "Tube End Forming", text: "Flaring, swaging, beading, expanding and reducing" },
    { icon: Boxes, title: "Aluminum Tube Bending", text: "Accurate bends without compromising structural or functional properties" },
  ],
  sections: [
    {
      label: "Aluminum Tube Bending",
      line1: "Aluminum Tube Bending for",
      line2: "Demanding Applications",
      intro: [
        "Aluminum is widely used in industrial manufacturing because of its favorable strength-to-weight ratio, corrosion resistance, and formability. However, forming aluminum tubing requires careful consideration of alloy characteristics, wall thickness, bend radius, and material temper.",
        "Our **aluminum tube bending** capabilities support components that require accurate bends without compromising their intended structural or functional properties. The process is particularly relevant for applications where weight reduction, efficient routing, and dimensional consistency are important.",
        "Depending on the component design, factors such as tube diameter, wall thickness, centerline radius, and bend angle influence tooling selection and process parameters. These considerations help minimize common forming challenges, including excessive ovality, wrinkling, wall thinning, and surface deformation.",
        "MMI's manufacturing operations support tight-radius bending requirements, including centerline radii of 1.2D for mild steel and aluminum applications, subject to the applicable material and component specifications.",
        "From individual formed components to repeat production requirements, our approach focuses on producing parts that meet the dimensional and functional requirements established by the customer.",
      ],
      process: {
        steps: [
          { icon: Ruler, label: "Material Selection" },
          { icon: Settings, label: "Tooling Setup" },
          { icon: Spline, label: "Tube Forming" },
          { icon: ClipboardCheck, label: "Dimensional Verification" },
        ],
        caption: "From material selection and tooling through forming and dimensional verification",
      },
    },
    {
      label: "Rotary Draw Bending",
      line1: "Rotary Draw Tube Bending for",
      line2: "Consistent Geometry",
      intro: [
        "For components involving multiple bends, controlled radii, and precise dimensional relationships, **rotary draw tube bending** offers an effective manufacturing solution.",
        "This process uses a rotating bend die to form the tube around a defined radius. Supporting tooling, including clamp dies, pressure dies, wiper dies, and internal mandrels where required, helps control material movement during forming.",
        "Mandrel support is particularly important when producing tight-radius bends or working with thinner tube walls. It helps limit cross-sectional distortion and maintain the internal passage required for fluid-carrying and other functional applications.",
      ],
      listLead: "Rotary draw bending is suitable for components that require:",
      items: [
        { text: "Multiple bends in different planes." },
        { text: "Consistent centerline radii and bend angles." },
        { text: "Controlled tube geometry across production batches." },
        { text: "Reduced deformation in tight-radius applications." },
        { text: "Accurate positioning within larger mechanical assemblies." },
      ],
      outro: [
        "The process also allows manufacturers to produce repeatable geometries across production runs, reducing variation that could otherwise affect downstream assembly and installation.",
        "MMI's tube bending operations include mandrel bending capabilities for demanding applications. Stainless steel components can be produced with centerline radii down to 1.5D, while mild steel and aluminum applications can support radii down to 1.2D, depending on component specifications.",
      ],
      stats: [
        { value: "1.5D", label: "Stainless steel components" },
        { value: "1.2D", label: "Mild steel and aluminum applications" },
      ],
    },
    {
      label: "End Forming",
      line1: "Tube End Forming and",
      line2: "Secondary Operations",
      headingAside: true,
      twoColumnItems: true,
      intro: [
        "A bent tube often requires additional processing before it can be integrated into a finished product. End forming modifies the geometry of the tube's ends to accommodate connections, fittings, joining processes, and assembly requirements.",
        "These operations are selected according to the component drawing and intended application.",
      ],
      listLead: "Depending on the required configuration, end forming processes may include:",
      items: [
        { title: "Flaring", text: "Expanding the tube opening to create a connection interface." },
        { title: "Swaging", text: "Reducing or reshaping the tube diameter." },
        { title: "Beading", text: "Creating raised features for retention or connection requirements." },
        { title: "Expanding", text: "Increasing the diameter of a selected tube section." },
        { title: "Reducing", text: "Producing smaller end diameters for component integration." },
      ],
      outro: [
        "Combining tube bending with appropriate end-forming operations can reduce the need for separate fabrication steps and simplify downstream assembly.",
      ],
    },
    {
      label: "OEM Support",
      line1: "Manufacturing Support for",
      line2: "OEM Requirements",
      intro: [
        "**MMI** works with OEM customers to manufacture components according to approved drawings, material requirements, dimensional tolerances, and quality specifications.",
        "Our manufacturing approach considers the complete component requirement rather than treating each forming operation independently. Material selection, tooling considerations, bend geometry, inspection requirements, and downstream integration are evaluated against the intended application.",
        "Where required, manufacturing quality controls include dimensional inspection, material traceability through Material Test Reports (MTRs), and final inspection documentation against approved drawings and control plans.",
        "With manufacturing operations across a global network spanning 15 locations in six countries, MMI supports customers seeking coordinated manufacturing and supply chain solutions.",
      ],
      quality: true,
      qualityDesign: "feature-cards",
    },
    {
      label: "Your Requirements",
      line1: "Discuss Your Tube",
      line2: "Bending Requirements",
      ctaOnLeft: true,
      intro: [
        "Whether your project involves lightweight aluminum components, complex multi-bend geometries, or formed tubular assemblies, MMI can support your manufacturing requirements.",
        "Share your component drawings, material specifications, and production requirements with our team to discuss a suitable manufacturing approach.",
        "**Contact MMI** to discuss your tube bending and end forming project.",
      ],
    },
  ],
  sectionIcons: [
    [],
    [Layers, Target, Ruler, Gauge, Boxes],
    [CircleDot, Waves, Hammer, Settings, Scissors],
    [],
    [],
  ],
  qualityIcons: [ClipboardCheck, Search, FileText, Globe2],
  faqs: [
    {
      question: "What determines the minimum achievable tube bend radius?",
      answer:
        "Material type, tube diameter, wall thickness, and tooling determine the minimum bend radius. The required radius must also account for material deformation and dimensional tolerances.",
    },
    {
      question: "What is rotary draw tube bending used for?",
      answer:
        "Rotary draw tube bending is used to produce accurate, repeatable bends, including tight-radius and multi-plane geometries, while maintaining consistent tube dimensions.",
    },
    {
      question: "Can aluminum tubing be bent without compromising structural integrity?",
      answer:
        "Yes. Proper aluminum tube bending requires suitable tooling, bend radii, and forming parameters to minimize cracking, wrinkling, and wall thinning.",
    },
    {
      question: "When is mandrel bending required?",
      answer:
        "Mandrel bending is recommended for thin-wall tubing, tight-radius bends, and applications where maintaining the tube's internal cross-section is critical.",
    },
    {
      question: "Can tube bending and end forming be performed together?",
      answer:
        "Yes. Combining tube bending and end forming reduces additional handling and supports efficient production of components with application-specific connection geometries.",
    },
  ],
};

const TubeBendingEndForming = () => <CapabilityPage data={data} />;

export default TubeBendingEndForming;

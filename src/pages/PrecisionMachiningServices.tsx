import { Cog, Gauge, Ruler, Layers, Wrench, Hammer, Settings, Target, Boxes, ShieldCheck, ClipboardCheck, FileText, Globe2, Search, CircleDot, Waves } from "lucide-react";
import CapabilityPage, { type CapabilityPageData } from "@/components/CapabilityPage";

const data: CapabilityPageData = {
  path: "/precision-machining-services",
  metaTitle: "Precision Machining Services | WLVTEC",
  metaDescription:
    "Reliable CNC machining for complex industrial components. Aluminum CNC machining and metal machining services for OEM manufacturing.",
  breadcrumb: "Precision Machining Services",
  eyebrow: "Precision Machining",
  h1Line1: "Precision Machining",
  h1Line2: "Services",
  subtitle: "Reliable CNC Machining for Complex Industrial Components",
  heroParagraphs: [
    "Manufacturing components for industrial applications requires accuracy, repeatability, and strict adherence to engineering specifications. Even minor dimensional variations can affect component fit, assembly performance, and the reliability of the finished product.",
    "Michigan Manufacturing International (MMI) provides precision machining solutions for OEMs across commercial vehicles, construction equipment, agricultural machinery, electric power, mining, oil and gas, and general industrial sectors.",
    "Our machining capabilities support the production of components manufactured to customer drawings, material specifications, dimensional tolerances, and application requirements. With machining integrated into a broader manufacturing network, MMI supports customers requiring individual machined parts as well as components that form part of larger assemblies.",
  ],
  heroCards: [
    { icon: Cog, title: "Aluminum CNC Machining", text: "Consistent dimensions and application-specific finishes" },
    { icon: Wrench, title: "Metal Machining Services", text: "Approved engineering drawings and manufacturing specifications" },
    { icon: Layers, title: "Secondary Machining", text: "For cast and forged components" },
    { icon: ShieldCheck, title: "Integrated Quality Control", text: "Dimensional inspection and final inspection documentation" },
  ],
  sections: [
    {
      label: "Aluminum Machining",
      line1: "Aluminum CNC Machining",
      line2: "for Industrial Components",
      headingAside: true,
      intro: [
        "Aluminum is a widely preferred material in modern manufacturing because of its lightweight properties, corrosion resistance, and machinability. Its versatility makes it suitable for components used in transportation, industrial machinery, equipment housings, structural assemblies, and fluid-handling systems.",
        "Our aluminum CNC machining solutions support OEM requirements for accurately manufactured aluminum components with consistent dimensions and application-specific finishes.",
        "Computer Numerical Control (CNC) machining uses programmed instructions to control cutting tools and remove material from a workpiece according to a defined design. The process enables manufacturers to achieve complex geometries and repeatable dimensions while maintaining control over critical component features.",
      ],
      listLead: "Successful aluminum machining requires consideration of several factors:",
      items: [
        { title: "Alloy selection", text: "Different aluminum grades have varying strength, hardness, machinability, and corrosion-resistance characteristics." },
        { title: "Dimensional tolerances", text: "Critical dimensions must be defined according to component function and assembly requirements." },
        { title: "Surface finish", text: "Surface characteristics can influence sealing, fitting, friction, and overall component performance." },
        { title: "Tooling and cutting parameters", text: "Appropriate cutting speeds, feeds, and tooling help manage material removal, heat generation, and surface quality." },
        { title: "Component geometry", text: "Features such as pockets, holes, slots, threads, and machined faces influence process planning and inspection requirements." },
      ],
      outro: [
        "By evaluating these factors against customer specifications, MMI supports the manufacture of aluminum components intended for consistent performance in demanding industrial environments.",
      ],
    },
    {
      label: "Metal Machining",
      line1: "Metal Machining Services",
      line2: "for OEM Manufacturing",
      headingAside: true,
      intro: [
        "Different industrial applications require components manufactured from materials with specific mechanical and functional properties. Steel, stainless steel, aluminum, and other engineering materials may require different machining strategies depending on their characteristics and intended use.",
        "MMI's metal machining services support customers requiring machined components produced to approved engineering drawings and manufacturing specifications.",
        "Our machining capabilities form part of a wider manufacturing offering that includes casting, forging, molding, tube bending, stamping, finishing, and mechanical assembly. This allows OEMs to coordinate machining requirements with other component manufacturing processes through an integrated supply partner.",
        "Machining can also be incorporated as a secondary operation for cast and forged components, helping achieve the final dimensions, interfaces, and functional features required for assembly.",
      ],
      listLead: "Typical machining requirements include:",
      items: [
        { text: "Producing precision mounting and mating surfaces." },
        { text: "Creating accurately positioned holes and threaded features." },
        { text: "Machining components to specified dimensional tolerances." },
        { text: "Achieving required surface characteristics." },
        { text: "Preparing components for subsequent assembly and finishing operations." },
      ],
      outro: [
        "Each manufacturing program is evaluated according to its material, geometry, production requirements, and approved inspection criteria.",
      ],
    },
    {
      label: "Quality Control",
      line1: "Integrated Manufacturing and",
      line2: "Quality Control",
      intro: [
        "Precision machining is only one part of producing a reliable industrial component. Material consistency, process control, dimensional verification, and traceability are equally important in maintaining quality across production batches.",
        "At MMI, manufacturing requirements are established against customer drawings, specifications, and applicable quality plans. Quality control measures include dimensional inspection, material traceability through Material Test Reports (MTRs), and final inspection documentation.",
        "Our manufacturing network also supports coordination between machining, component sourcing, finishing, and assembly operations. This is particularly relevant for OEMs managing multiple component suppliers and seeking greater consistency across their manufacturing programs.",
        "Through our operations in 15 locations across six countries, MMI combines manufacturing capabilities with coordinated supply chain management to support industrial customers across international markets.",
      ],
      quality: true,
      qualityDesign: "feature-cards",
    },
    {
      label: "Your Next Program",
      line1: "Precision Machining for Your",
      line2: "Next Manufacturing Program",
      intro: [
        "Whether you require machined aluminum components, secondary machining for castings and forgings, or production components manufactured to detailed engineering specifications, MMI offers manufacturing support aligned with your requirements.",
        "Our team works with OEMs to understand component drawings, material requirements, tolerances, inspection criteria, and production expectations before determining an appropriate manufacturing approach.",
        "Contact Michigan Manufacturing International to discuss your precision machining requirements.",
      ],
    },
  ],
  sectionIcons: [
    [Settings, Ruler, Waves, Wrench, Boxes],
    [Target, CircleDot, Ruler, Gauge, Hammer],
    [],
    [],
  ],
  qualityIcons: [ClipboardCheck, Search, FileText, Globe2],
  faqs: [
    {
      question: "Which aluminum grades are suitable for CNC machining?",
      answer:
        "Common grades include 6061, 6063, and 7075. Selection depends on the component's strength, corrosion resistance, machinability, and application requirements.",
    },
    {
      question: "What information is required for an aluminum CNC machining quote?",
      answer:
        "Manufacturers typically require engineering drawings or CAD models, material specifications, dimensional tolerances, surface finish requirements, and estimated production volumes.",
    },
    {
      question: "How is dimensional accuracy maintained during machining?",
      answer:
        "Controlled machining parameters, suitable tooling, process monitoring, and dimensional inspections help maintain accuracy and repeatability across production batches.",
    },
    {
      question: "Can cast and forged components undergo CNC machining?",
      answer:
        "Yes. CNC machining is commonly used as a secondary operation to achieve precise dimensions, mounting features, threaded holes, and finished surfaces.",
    },
    {
      question: "What materials can metal machining services accommodate?",
      answer:
        "Depending on equipment and process capabilities, metal machining services can accommodate aluminum, carbon steel, stainless steel, and other engineering metals. Material selection depends on component specifications and application requirements.",
    },
  ],
};

const PrecisionMachiningServices = () => <CapabilityPage data={data} />;

export default PrecisionMachiningServices;

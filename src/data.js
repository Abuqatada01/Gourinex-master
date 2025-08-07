const industriesData = [
    {
        industry: "Textile, Pretreatment & Finishing",
        card: {
            name: "TexPro Ultra",
            formula: "A unique blend of advanced surfactants, dispersing agents, and wetting additives designed for efficient textile pretreatment and finishing processes. Optimized for both natural and synthetic fibers, ensuring deep penetration and superior fabric preparation.",
            productDetails: "TexPro Ultra provides consistent results across a range of textile substrates. It enhances dye uptake, improves whiteness index, and minimizes re-deposition of impurities. Compatible with continuous and batch processes, it ensures maximum cleaning with minimal foaming. The product maintains fabric integrity while significantly reducing water and energy consumption during processing.",
            benefits: "Superior wetting and penetration; enhances whiteness and dye uniformity; eco-friendly formulation reducing effluent load; compatible with modern low-temperature processes; excellent anti-redeposition properties for cleaner fabric surfaces; minimizes resource usage; improves production throughput; reduces operating costs; ensures consistent high-quality finish across batches; simplifies inventory by replacing multiple conventional pretreatment chemicals."
        },
        tds: {
            fileLink: "/tds/texpro_ultra.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    },
    {
        industry: "Detergent & Cleaning Chemicals",
        card: {
            name: "CleanMax Power",
            formula: "A concentrated multi-enzyme liquid containing protease, amylase, and lipase combined with biodegradable surfactants, builders, and brighteners. Specifically formulated for high-performance detergents used in laundry and industrial cleaning applications, ensuring powerful stain removal and brightness enhancement.",
            productDetails: "CleanMax Power enables deep cleaning by targeting a wide range of organic soils including proteins, starches, and greases. Its balanced pH ensures fabric care while delivering superior cleaning at low temperatures. It is suitable for both liquid and powder formulations, enhancing product performance across water hardness variations. Stable in storage and easy to blend into detergent bases.",
            benefits: "Exceptional stain removal; extends fabric life; works effectively in cold water; reduces energy costs; environmentally safe ingredients; enhances detergent efficiency; compatible with high-efficiency washing machines; reduces rewash rates; maintains color vibrancy; suitable for home and commercial laundry; boosts customer satisfaction with visibly cleaner fabrics."
        },
        tds: {
            fileLink: "/tds/cleanmax_power.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    },
    {
        industry: "Agrochemical Formulation Aids",
        card: {
            name: "AgroSol Boost",
            formula: "An advanced adjuvant system combining non-ionic and anionic surfactants, wetting agents, and spreader-stickers tailored for use with herbicides, insecticides, and fungicides. Formulated to improve pesticide effectiveness and reduce active ingredient runoff.",
            productDetails: "AgroSol Boost maximizes active ingredient coverage and adhesion on plant surfaces, improving penetration and translocation within target crops. The formulation enhances rainfastness and reduces drift, enabling better pest and weed control with lower application rates. It is compatible with a broad spectrum of crop protection chemicals and meets regulatory requirements for agricultural adjuvants.",
            benefits: "Improves pesticide efficacy; reduces spray volumes; enhances crop yield; increases rain resistance; minimizes leaching into soil; optimizes cost by reducing chemical waste; safe for a wide range of crops; easy to handle and mix; provides uniform droplet spread; improves farmer profitability; lowers environmental impact of agrochemical use."
        },
        tds: {
            fileLink: "/tds/agrosol_boost.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    },
    {
        industry: "Personal Care & Cosmetic Bases",
        card: {
            name: "DermaBase Luxe",
            formula: "A premium blend of natural emollients, thickeners, stabilizers, and conditioning agents designed as a base for lotions, creams, serums, and personal care formulations. Free from parabens, sulfates, and silicones, ensuring safe and gentle skin application.",
            productDetails: "DermaBase Luxe provides a luxurious, silky texture with excellent spreadability and quick absorption. It supports both oil-in-water and water-in-oil emulsions, offering formulators flexibility. Its high compatibility with active ingredients like vitamins, botanical extracts, and essential oils makes it ideal for creating customized skincare products.",
            benefits: "Smooth, non-greasy finish; excellent moisturizing properties; enhances active ingredient delivery; hypoallergenic formulation; reduces formulation time; stable under varying pH and temperature; vegan and cruelty-free; minimizes need for synthetic additives; simplifies cosmetic development; creates high-value personal care lines."
        },
        tds: {
            fileLink: "/tds/dermabase_luxe.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    },
    {
        industry: "Industrial & Institutional Cleaning (I&I)",
        card: {
            name: "ProClean HD",
            formula: "A concentrated alkaline cleaner fortified with sequestrants, solvents, and corrosion inhibitors for heavy-duty industrial and institutional cleaning applications. Designed for removing grease, oil, carbon deposits, and tough industrial soils.",
            productDetails: "ProClean HD performs effectively on a wide range of hard surfaces including metal, concrete, and machinery. It works well in both manual and automated cleaning systems. Its low-foaming nature makes it ideal for high-pressure washers and CIP systems. The product is biodegradable and phosphate-free, meeting modern environmental standards.",
            benefits: "Powerful degreasing; rapid soil removal; reduces cleaning time; safe on most industrial surfaces; minimizes downtime; non-toxic to operators; enhances workplace safety; reduces need for mechanical scrubbing; maintains equipment performance; cost-effective concentrated formula; supports green cleaning initiatives."
        },
        tds: {
            fileLink: "/tds/proclean_hd.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    },
    {
        industry: "Paints, Inks & Coatings",
        card: {
            name: "CoatFlow Master",
            formula: "A high-performance additive package comprising flow modifiers, defoamers, and dispersing agents designed for solvent-borne and water-borne paints, inks, and coatings. Engineered for superior leveling, gloss, and pigment dispersion.",
            productDetails: "CoatFlow Master ensures uniform film formation with minimal surface defects such as craters, fisheyes, and pinholes. It enhances color strength, improves storage stability, and facilitates smooth application across spraying, rolling, or brushing techniques. Suitable for decorative, automotive, and industrial coating systems.",
            benefits: "Improves surface appearance; enhances gloss and color development; reduces surface defects; stabilizes pigment dispersions; supports high-speed production; compatible with a wide range of resins; improves end-user satisfaction; reduces formulation complexity; extends shelf life of finished paints; contributes to premium product performance."
        },
        tds: {
            fileLink: "/tds/coatflow_master.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    },
    {
        industry: "Water Treatment",
        card: {
            name: "AquaTreat Advance",
            formula: "A synergistic blend of scale inhibitors, corrosion preventatives, dispersants, and biocides optimized for industrial cooling towers, boilers, and closed-loop water systems. Designed to ensure efficient heat exchange and system longevity.",
            productDetails: "AquaTreat Advance effectively controls scale, corrosion, and biological fouling under varied water conditions. The formulation is stable at high temperatures and compatible with automated dosing systems. It reduces maintenance costs, conserves water, and meets stringent discharge standards for industrial water treatment programs.",
            benefits: "Prolongs equipment life; reduces water and energy consumption; improves heat transfer efficiency; controls microbial growth; ensures regulatory compliance; minimizes downtime; lowers total operating cost; compatible with a wide range of metallurgy; supports sustainable water management; improves plant reliability."
        },
        tds: {
            fileLink: "/tds/aquatreat_advance.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    },
    {
        industry: "Oilfield & Lubricant Additives",
        card: {
            name: "LubeGuard Xtreme",
            formula: "A robust package of antioxidants, anti-wear agents, detergents, dispersants, and friction modifiers tailored for engine oils, hydraulic fluids, and gear oils. Engineered to extend oil life and protect equipment in extreme conditions.",
            productDetails: "LubeGuard Xtreme enhances thermal and oxidative stability, prevents sludge formation, and maintains viscosity even at high operating temperatures. It reduces friction and wear, ensuring smoother equipment performance. Compatible with both mineral and synthetic base stocks, suitable for onshore and offshore applications.",
            benefits: "Extends drain intervals; improves fuel efficiency; protects against rust and corrosion; reduces maintenance frequency; ensures smooth start-up in cold weather; increases equipment uptime; supports emission reduction goals; compatible with modern emission control systems; enhances customer confidence in lubricant quality."
        },
        tds: {
            fileLink: "/tds/lubeguard_xtreme.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    },
    {
        industry: "Leather, Paper & Pulp",
        card: {
            name: "FiberSoft Prime",
            formula: "A sophisticated blend of softening agents, leveling additives, and dispersants tailored for leather finishing and paper pulp processing. Designed to improve hand feel, flexibility, and printability of finished products.",
            productDetails: "FiberSoft Prime ensures uniform penetration in leather and efficient dispersion in pulp. It enhances softness, improves dye uniformity, and increases paper smoothness for superior print clarity. Compatible with eco-friendly tanning and bleaching processes, supporting sustainable leather and paper production.",
            benefits: "Enhances softness and texture; improves color depth; increases durability; compatible with modern eco-processes; reduces processing time; provides premium quality finishes; reduces chemical waste; improves print and coating uniformity; simplifies production workflows; boosts product appeal in competitive markets."
        },
        tds: {
            fileLink: "/tds/fibersoft_prime.pdf"
        },
        clientData: {
            name: "",
            companies: "",
            email: "",
            number: ""
        }
    }
];

export default industriesData;

import {singleGirderCraneImg,doubleGirderCraneImg,gantryCranesImg,JibCranesImg,WireRopeElectricHoistImg,
    ElectricPanelsImg,GoodsLiftImg, trustImg,experienceImg,successImg ,
     youtubeLogo, facebookLogo,linkedInLogo,instagramLogo, mailLogo,mapLogo,gstLogo,callLogo,service1,service2,service3,service4,service5,
     single_girder,gantry_crane,jib_crane,double_girder,wire_rope_hoist,goods_lift} from "./assets";


export const socialLogo = [youtubeLogo, facebookLogo,linkedInLogo,instagramLogo];

export const mapUrl = `https://maps.google.com/?q=SURVEY+NO+:+898,+003,+Harsoli+Rd,+near+PRIMARY+SCHOOL,+Kadadra,+382305`;


export const homeStats = [{img : trustImg, number : 20,numbersuffix : 'k+', name : 'Trusted Customers'}, {img : experienceImg, number : 15, numbersuffix : '+', name : 'Years of Experience'}, {img : successImg, number : 40, numbersuffix : 'k+', name : 'Successful Installations'}]

export const homeCards = [
    {
        heading : 'Download the MP Crane Catalogue.',
        content: 'Dive Deeper into Exceptional Service & Industry-Leading Solutions.',
        button : 'DOWNLOAD',
        link : ''
        },
    {
        heading : 'Where Innovation Meets Expertise', 
        content: 'Learn more about MP crane and services we provide.',
        button : 'LEARN MORE',
        link : '/discover#services' 
    }]

export const navlists = [
    {navItem : 'Home', navPath : '/', navlists:[], navImgs : []},
    {navItem : 'Products', navPath : '/products', 
        navlists: [ 
            {navItem : 'Single girder E.O.T crane', navPath : '/products/single-girder-EOT-crane'}, 
            {navItem : 'Double girder E.O.T crane', navPath : '/products/double-girder-EOT-crane'}, 
            {navItem : 'Gantry Cranes',  navPath : '/products/gantry-cranes'},
            {navItem : 'JIB Cranes', navPath : '/products/JIB-cranes'},
            {navItem : 'Wire Rope Electric Hoist', navPath : '/products/wire-rope-electric-hoist'},
            {navItem : 'Electric Panels', navPath : '/products/electric-panels'},
            {navItem : 'Goods Lift', navPath : '/products/goods-lift'},
        ],
        navImgs : [singleGirderCraneImg, doubleGirderCraneImg, gantryCranesImg, JibCranesImg, WireRopeElectricHoistImg, ElectricPanelsImg, GoodsLiftImg]
    },
    {navItem : 'Discover', navPath : '/discover',
        navlists: [ 
            {navItem : 'About Us', navPath : '/discover#about-us',  }, 
            {navItem : 'Services', navPath : '/discover#services',  }, 
            {navItem : 'Our Clients', navPath : '/discover#clients', },
            {navItem : 'Certifications', navPath : '/discover#certifications',},
            {navItem : 'Applications', navPath : '/discover#applications',},
        ],
        navImgs : []
    },
    {navItem : 'Gallery', navPath : '/gallery', navlists:[], navImgs : []},
];

export const contact = {
    address : ['MP CRANE INDIA','Survey No: 898/003','Near Primary School','Kadadara Harsoli road','Kadadara, Ghadhinagar 382305'],
    mapLogo: mapLogo,
    gst : '24ABOFM5071E1Z9',
    gstLogo : gstLogo,
    email : ['mpelectricalengineering@yahoo.com', 'info@mpcraneindia.com'],
    emailLogo: mailLogo,
    mobile : [8000828390],
    mobileLogo : callLogo
}

export const productLists = [ 
    {
        product : 'Single girder E.O.T crane', 
        productPath : 'single-girder-EOT-crane',
        productImg : singleGirderCraneImg,
        carouselImgs : single_girder, 
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : '1 Ton to 50 Tons'
            },
            {
                heading: 'Span',
                details : '5 to 35 meters'
            },
            {
                heading: 'Height',
                details : 'Height of Lift Up to 75m'
            },
            {
                heading: 'Advantages',
                details : 'Low dead weight, high hook approach'
            }

        ],
        description : 'MP Crane India offers precision-engineered Single Girder EOT Cranes, ideal for efficient material handling across various industries. Designed in compliance with Indian standards, these cranes combine durability with superior operational functionality. With their cost-effective design, they ensure optimal space utilization, reduced load impact on the structure, and smooth, safe movement of heavy loads. Ideal for light to medium-duty applications, they offer an excellent balance of performance and reliability.',
        
    }, 
    {
        product : 'Double girder E.O.T crane', 
        productPath : 'double-girder-EOT-crane',
        productImg : doubleGirderCraneImg,
        carouselImgs: double_girder,
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 30T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 31m'
            },
            {
                heading: 'Design',
                details : 'Torsion-free box girders, articulated end carriages'
            },
            {
                heading: 'Advantages',
                details : 'High capacity, low dead weight, optimal for wide spans'
            }

        ],
        description : 'Our Double Girder EOT Cranes are built for heavy-duty lifting with robust twin girders for added strength and stability. Ideal for lifting large loads and spanning wide workspaces, they offer high load capacities with reduced deflection. Designed with advanced computer-aided engineering for optimized performance and low self-weight, these cranes ensure efficient lifting in industries like steel, fabrication, and heavy engineering.',
        
    }, 
    {
        product : 'Gantry Cranes', 
        productPath : 'gantry-cranes',
        productImg : gantryCranesImg,
        carouselImgs: gantry_crane,
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 50T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 40m'
            },
            {
                heading: 'Applications',
                details : 'Ports, yards, engineering sites, warehouses'
            },
            {
                heading: 'Variants',
                details : 'Single & Double girder options'
            }

        ],
        description : 'MP Crane manufactures rugged and efficient Gantry Cranes used for outdoor applications and heavy material handling in open yards, shipyards, and construction sites. Built to international quality standards, these cranes are fabricated from high-grade steel and are available in both single and double girder options. Designed to run on floor-mounted rails, they ensure long-term reliability and safe operations under demanding conditions.',
        
    },
    {
        product : 'JIB Cranes', 
        productPath : 'JIB-cranes',
        productImg : JibCranesImg,
        carouselImgs: jib_crane,
        detailsPair : [
            {
                heading: 'Rated Slewing Range',
                details : '360° Continuous'
            },
            {
                heading: 'Structure',
                details : 'Compact, modular design with high usable height'
            },
            {
                heading: 'Compliance',
                details : 'IS codes & safety regulations'
            },
            {
                heading: 'Built-in Safety',
                details : 'Limit switches, overload protection, quality braking'
            }

        ],
        description : "MP Crane's Jib Cranes offer versatile, space-saving lifting solutions for localized operations. Engineered with international safety and performance standards, these cranes are known for their robust structure, high hook height, and smooth 360-degree rotation. Designed for medium to heavy loads, they are perfect for use inside buildings where overhead cranes are not feasible.",
        
    },
    {
        product : 'Wire Rope Electric Hoist', 
        productPath : 'wire-rope-electric-hoist',
        productImg : WireRopeElectricHoistImg,
        carouselImgs: wire_rope_hoist,
        detailsPair : [
            {
                heading: 'Design Standard',
                details : 'IS 3938'
            },
            {
                heading: 'Special Features',
                details : 'Micro speed (10%), compact size, fail-safe brakes'
            },
            {
                heading: 'Applications',
                details : 'Steel mills, foundries, chemical plants'
            },
            {
                heading: 'Electricals',
                details : 'Step-down voltage controls (110V/42V/24V)'
            }

        ],
        description : 'MP Crane offers premium quality Electric Wire Rope Hoists designed for performance, reliability, and ease of maintenance. These compact hoists feature spur/helical gears, powerful motors, and safety brakes that ensure secure load handling even during power failure. Built as per IS standards, they are perfect for applications requiring high speed, high lift, or micro-speed operations.',
       
    },
    {
        product : 'Electric Panels', 
        productPath : 'electric-panels',
        productImg : ElectricPanelsImg,
        carouselImgs: [ElectricPanelsImg],
        detailsPair : [
            {
                heading: 'Applications',
                details : 'Commercial, telecom, R&D labs, hospitals'
            },
            {
                heading: 'Design',
                details : 'Customized per project requirements'
            },
            {
                heading: 'Build Quality',
                details : 'Industrial-grade materials'
            },
            {
                heading: 'Standards',
                details : 'Compliant with national safety guidelines'
            }

        ],
        description : 'MP Crane designs and supplies high-quality Electrical Panels tailored to customer requirements across diverse sectors. These panels are fabricated using top-grade materials and offer reliable, safe operation. Widely used in industrial, commercial, and institutional environments, they are built to meet rigorous quality and safety benchmarks.',
        
    },
    {
        product : 'Goods Lift', 
        productPath : 'goods-lift',
        productImg : GoodsLiftImg,
        carouselImgs: goods_lift,
        detailsPair : [
            {
                heading: 'Build',
                details : 'Rugged, corrosion-resistant structure'
            },
            {
                heading: 'Applications',
                details : 'Warehouses, factories, storage facilities'
            },
            {
                heading: 'Capacity',
                details : 'Custom-built as per client specifications'
            },
            {
                heading: 'Durability',
                details : 'High service life, low maintenance'
            }

        ],
        description : 'MP Crane manufactures durable and robust Goods Lifts ideal for vertical transportation of materials in industrial and commercial settings. Built with corrosion-resistant materials and engineered for long-lasting use, these lifts are designed to handle heavy loads safely and efficiently.',
    },
];

export const discover = [
    {navItem : 'About Us', path : '#about-us'}, 
    {navItem : 'Services', path : '#services'}, 
    {navItem : 'Our Clients', path : '#clients'},
    {navItem : 'Certifications', path : '#certifications'},
    {navItem : 'Applications', path : '#applications'},
];

export const services = [
    {heading : 'Crane Selection and Installation',image:service1, content : 'We take the guesswork out of crane selection. Our experts will work closely with you to understand your lifting requirements, recommend the most suitable crane type (single girder EOT, double girder EOT, or Goliath/Gantry), and handle the entire installation process.'},
    {heading : 'Control System Selection',image:service2, content : "We offer a variety of control system options to match your specific needs and budget. Our team will guide you in choosing the most appropriate system for your crane's usage."},
    {heading : 'Structural Design',image:service3, content : 'Our experienced engineers will design the supporting structures for your crane, including gantry rails, girders, and columns. We also design monorails and supports for electric hoists, ensuring optimal functionality and safety.'},
    {heading : 'Power and Cabling Solutions',image:service4, content : 'Our services encompass selecting and sizing down shop leads, cable reeling drums, and cables for your crane. We will also design and recommend the most economical routing for incoming cables and protective equipment, considering your workshop layout.'},
    {heading : 'Turnkey Project Management',image:service5, content : 'For a truly seamless experience, we offer complete turnkey project management. This includes everything from design and consultation to shed and building construction, project supervision, equipment supply, installation, testing, commissioning, and final handover.'},
]

  
export const clientList = [
  "AIRA 4MATIC",
  "AIRA EURO AUTOMATION",
  "AIRMAX PNEUMATICS LTD.Ahmedabad.",
  "Ames Impex Electrical Pvt.Ltd. Naroda.",
  "ARCHIT ORGANICS,BHAVNAGAR.",
  "Bhagwati Intermediates.Ahmedabad.",
  "Bhagwati Spherocast pvt.ltd.Ahmedabad.",
  "CHAMUNDA SPUN PIPE,NADIAD.",
  "Dev Industries,Mahudi Vijapur.",
  "EVERCREAST PROJECTS ADANI PORT",
  "FIBREZONE,Gandhinagar.",
  "GIRIRAJ PRINT",
  "GUJARAT METAL PVT LTD., BARODA.",
  "HAITIAN HUAYAN M/C INDIA PVT.LTD.-KADI",
  "HAWA ENGINEERING PVT. LTD.",
  "Inductotherm (I) PVT.LTD.",
  "IVC pump pvt ltd.Ahmedabad.",
  "KASTWEL FOUNDRIES,VATVA",
  "LA-GAJJAR MACHINERIES PVT.LTD,AHMEDABAD.",
  "LAXMIDEEP ENGINEERS.",
  "LIPI DOCS",
  "LUFT TECHNOCAST PVT.LTD.",
  "Mahavir Foundry,Ahmedabad.",
  "METSO INDIA PVT.LTD.AHMEDABAD",
  "MOSCOT Pumps,Ahmedabad.",
  "MUKESH NOTE-BOOK ,BHAVNAGAR.",
  "Nami Steel India Pvt.Ltd.",
  "NAVKAR TRANSCORE, AHMEDABAD.",
  "Polar Industries.Ahmedabad.",
  "PRECISION ROLLMAKE,Ahmedabad.",
  "Prima Automation (I) pvt.Ltd.",
  "PROCYON TECHNOLOGY-AHMEDABAD",
  "PHOENIX IND.SILVASSA",
  "RAKSH MINE , JODHPUR,RAJSTHAN.",
  "RAMA CYLINDER GANDHIDHAM",
  "REFRAHOLD ,Gandhinagar-Mansa.",
  "REN JETTING SYS LLP, AHMEDABAD.",
  "S N ROLEX,Mahemdawad.",
  "SAARUS KOKO, SANAND AHMEDABAD.",
  "SAM TUBES, CHHATRAL,MEHSANA.",
  "SANELITE SOLAR-AHMEDABAD",
  "SATURN TECHNOCAST, SANAND AHMEDABAD",
  "SCODA TUBES , CHHATRAL",
  "SHAH INDUSTRIES",
  "SHANGHAVI ENGINEERS & FOUNDRY - AHMEDABAD",
  "SHK POLYMERS,AHMEDABABD.",
  "SHREE BIO CARE SYS PVT.LTD.",
  "SHREE KHAMBHALAY TUBES, AHMEDABAB",
  "SHREE SHAKTI GUJ.PVT.LTD,Zaak Dehgam.",
  "Shreeram Metals,Ahmedabad.",
  "SHRIYAM STEELS.",
  "SPX FLOW TECHNOLOGIES , ODHAV",
  "SUPERLATIVE FOUNDRY, RAJKOT.",
  "TOOL ASIAN, AHMEDABABD.",
  "VAMAN PRESTRESSING, SURENDRANAGAR.",
  "Wel-Alloys pvt.Ltd. Zaak,Gandhinagar.",
  "A S ENGG",
  "AIRMAX PNEUMATICS.AHMEDABAD",
  "AMBICA HYDRAULICS PVT.LTD., AHMEDABAD.",
  "ANANT METAL",
  "BHAGWATI IND. CHHATRAL",
  "BHEL BHOPAL(BLUE STAR)",
  "BRADY AND MORRIS",
  "C G ISPAT CHHATISGARH",
  "CAPPEX IND.",
  "CHETAN GLASS GANDHINAGAR",
  "DEV IND.VIJAPUR",
  "DEVNIDHI IND.",
  "DYNOMEC PUMPS , DEWAS",
  "F B VARUNA",
  "GREEN GLOBE PVT LTD.",
  "I H CASTING",
  "JEE PUMPS",
  "JMA ALLOYS",
  "JRN FOUNDRY DEHGAM",
  "KAMAL SHAFT PVT LTD",
  "Kirlosker Brothers Ltd.Sanand.",
  "KUMAR IND.",
  "LIFT AND LASH",
  "LUBI IND LLP ZAK",
  "LUFT TECHNOCAST",
  "MBR FLEXIBLE AHAMEDABAD",
  "MEET PAPER",
  "METALIC RAJKOT",
  "N K PIGMENTS ,SHAYKKA VAPI",
  "NARAYAN ELECTRICAL",
  "NISARG ENGG .",
  "OMEGA INNOVATION",
  "PORWAL AUTO PITHAMPUR INDORE",
  "PORWAL DIESEL ,PITHAMPUR INDORE",
  "PROGYON IND.",
  "RASHMI METALIK ,KOLKATTA",
  "RATNAMANI PIPES CHHATRAL",
  "RAVI ENTERPRISE",
  "ROTOTECH ENGG. ZAK",
  "RRPL PVT LTD",
  "RYMIDAS IND.AHMEDABAD",
  "SAGARDEEP ALLOYS",
  "SAMRUDHHI WIRES ZAK.",
  "SHUBHLABH CASTING PVT.LTD",
  "TIRTH PACKAGING",
  "UNION RUBBER PVT LTD VITHALAPUR",
  "VECTOR ENGG SANAND VIRAMGAM",
  "ELECTROTHERM ( I ) PVT.LTD.",
  "METSO OUTOTAC INDIA PVT LTD.BARODA",
  "GOPI STEEL ,ZAK,GANDHINAGAR"
];
  
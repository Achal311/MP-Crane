import {singleGirderCraneImg,doubleGirderCraneImg,gantryCranesImg,JibCranesImg,WireRopeElectricHoistImg,
    ElectricPanelsImg,GoodsLiftImg, slider1, trustImg,experienceImg,successImg ,jswIcon,ltIcon , railwayIcon,
     tataIcon ,toyotaIcon,youtubeLogo, facebookLogo,linkedInLogo,instagramLogo, mailLogo,mapLogo,gstLogo,callLogo,aboutImg2} from "./assets";

export const clientHome = [ltIcon,railwayIcon,tataIcon,toyotaIcon,jswIcon,tataIcon,toyotaIcon,railwayIcon]
export const clientDiscover = [ltIcon,railwayIcon,tataIcon,toyotaIcon,ltIcon,jswIcon,tataIcon,toyotaIcon,railwayIcon, ltIcon,railwayIcon,tataIcon,toyotaIcon,jswIcon,tataIcon,toyotaIcon,railwayIcon]


export const bgImageCaro = [slider1,slider1,slider1]
export const socialLogo = [youtubeLogo, facebookLogo,linkedInLogo,instagramLogo];

export const mapUrl = `https://maps.google.com/?q=SURVEY+NO+:+898,+003,+Harsoli+Rd,+near+PRIMARY+SCHOOL,+Kadadra,+382305`;


export const homeStats = [{img : trustImg, number : 20,numbersuffix : 'k+', name : 'Trusted Customers'}, {img : experienceImg, number : 15, numbersuffix : '+', name : 'Years of Experience'}, {img : successImg, number : 40, numbersuffix : 'k+', name : 'Successful Installations'}]

export const homeCards = [
    {
        heading : 'Download the MP Cranes Catalogue.',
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
        carouselImgs : [singleGirderCraneImg,doubleGirderCraneImg,JibCranesImg,doubleGirderCraneImg,singleGirderCraneImg], 
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 10T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 20m'
            },
            {
                heading: 'Height',
                details : 'Height of Lift Up to 75m'
            }

        ],
        description : 'MP Crane is engaged in manufacture and export of Single Girder EOT Cranes includes Material Handling EOT Cranes with capacity ranging from 1 ton to 50 ton. These single girder overhead cranes are fabricated by us keeping into consideration the Indian standards. Dimensionally accurate and functionally superior, these cranes are immensely used in diverse industries for material handling.',
        
    }, 
    {
        product : 'Double girder E.O.T crane', 
        productPath : 'double-girder-EOT-crane',
        productImg : doubleGirderCraneImg,
        carouselImgs: [doubleGirderCraneImg,doubleGirderCraneImg,doubleGirderCraneImg,doubleGirderCraneImg,doubleGirderCraneImg],
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 10T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 20m'
            },
            {
                heading: 'Height',
                details : 'Height of Lift Up to 75m'
            }

        ],
        description : 'MP Crane is engaged in manufacture and export of Single Girder EOT Cranes includes Material Handling EOT Cranes with capacity ranging from 1 ton to 50 ton. These single girder overhead cranes are fabricated by us keeping into consideration the Indian standards. Dimensionally accurate and functionally superior, these cranes are immensely used in diverse industries for material handling.',
        
    }, 
    {
        product : 'Gantry Cranes', 
        productPath : 'gantry-cranes',
        productImg : gantryCranesImg,
        carouselImgs: [gantryCranesImg,gantryCranesImg,gantryCranesImg,gantryCranesImg,gantryCranesImg],
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 10T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 20m'
            },
            {
                heading: 'Height',
                details : 'Height of Lift Up to 75m'
            }

        ],
        description : 'MP Crane is engaged in manufacture and export of Single Girder EOT Cranes includes Material Handling EOT Cranes with capacity ranging from 1 ton to 50 ton. These single girder overhead cranes are fabricated by us keeping into consideration the Indian standards. Dimensionally accurate and functionally superior, these cranes are immensely used in diverse industries for material handling.',
        
    },
    {
        product : 'JIB Cranes', 
        productPath : 'JIB-cranes',
        productImg : JibCranesImg,
        carouselImgs: [JibCranesImg,JibCranesImg,JibCranesImg,JibCranesImg,JibCranesImg],
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 10T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 20m'
            },
            {
                heading: 'Height',
                details : 'Height of Lift Up to 75m'
            }

        ],
        description : 'MP Crane is engaged in manufacture and export of Single Girder EOT Cranes includes Material Handling EOT Cranes with capacity ranging from 1 ton to 50 ton. These single girder overhead cranes are fabricated by us keeping into consideration the Indian standards. Dimensionally accurate and functionally superior, these cranes are immensely used in diverse industries for material handling.',
        
    },
    {
        product : 'Wire Rope Electric Hoist', 
        productPath : 'wire-rope-electric-hoist',
        productImg : WireRopeElectricHoistImg,
        carouselImgs: [WireRopeElectricHoistImg,WireRopeElectricHoistImg,WireRopeElectricHoistImg,WireRopeElectricHoistImg],
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 10T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 20m'
            },
            {
                heading: 'Height',
                details : 'Height of Lift Up to 75m'
            }

        ],
        description : 'MP Crane is engaged in manufacture and export of Single Girder EOT Cranes includes Material Handling EOT Cranes with capacity ranging from 1 ton to 50 ton. These single girder overhead cranes are fabricated by us keeping into consideration the Indian standards. Dimensionally accurate and functionally superior, these cranes are immensely used in diverse industries for material handling.',
       
    },
    {
        product : 'Electric Panels', 
        productPath : 'electric-panels',
        productImg : ElectricPanelsImg,
        carouselImgs: [ElectricPanelsImg,ElectricPanelsImg,ElectricPanelsImg,ElectricPanelsImg],
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 10T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 20m'
            },
            {
                heading: 'Height',
                details : 'Height of Lift Up to 75m'
            }

        ],
        description : 'MP Crane is engaged in manufacture and export of Single Girder EOT Cranes includes Material Handling EOT Cranes with capacity ranging from 1 ton to 50 ton. These single girder overhead cranes are fabricated by us keeping into consideration the Indian standards. Dimensionally accurate and functionally superior, these cranes are immensely used in diverse industries for material handling.',
        
    },
    {
        product : 'Goods Lift', 
        productPath : 'goods-lift',
        productImg : GoodsLiftImg,
        carouselImgs: [GoodsLiftImg,GoodsLiftImg,GoodsLiftImg,GoodsLiftImg,GoodsLiftImg],
        detailsPair : [
            {
                heading: 'Safe Working Load',
                details : 'Capacity upto 10T'
            },
            {
                heading: 'Span',
                details : 'Span Up to 20m'
            },
            {
                heading: 'Height',
                details : 'Height of Lift Up to 75m'
            }

        ],
        description : 'MP Crane is engaged in manufacture and export of Single Girder EOT Cranes includes Material Handling EOT Cranes with capacity ranging from 1 ton to 50 ton. These single girder overhead cranes are fabricated by us keeping into consideration the Indian standards. Dimensionally accurate and functionally superior, these cranes are immensely used in diverse industries for material handling.',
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
    {heading : 'Crane Selection and Installation',image:aboutImg2, content : 'We take the guesswork out of crane selection. Our experts will work closely with you to understand your lifting requirements, recommend the most suitable crane type (single girder EOT, double girder EOT, or Goliath/Gantry), and handle the entire installation process.'},
    {heading : 'Control System Selection',image:aboutImg2, content : "We offer a variety of control system options to match your specific needs and budget. Our team will guide you in choosing the most appropriate system for your crane's usage."},
    {heading : 'Structural Design',image:aboutImg2, content : 'Our experienced engineers will design the supporting structures for your crane, including gantry rails, girders, and columns. We also design monorails and supports for electric hoists, ensuring optimal functionality and safety.'},
    {heading : 'Power and Cabling Solutions',image:aboutImg2, content : 'Our services encompass selecting and sizing down shop leads, cable reeling drums, and cables for your crane. We will also design and recommend the most economical routing for incoming cables and protective equipment, considering your workshop layout.'},
    {heading : 'Turnkey Project Management',image:aboutImg2, content : 'For a truly seamless experience, we offer complete turnkey project management. This includes everything from design and consultation to shed and building construction, project supervision, equipment supply, installation, testing, commissioning, and final handover.'},
]


export const clientList = [
    "Acme Corporation", "Globex Industries", "Wayne Enterprises", "Stark Industries", "Oscorp", 
    "Umbrella Corporation", "Cyberdyne Systems", "Initech", "Weyland-Yutani", "Hooli",
    "Soylent Corp", "Wonka Industries", "Gekko & Co", "Dunder Mifflin", "Tyrell Corporation",
    "BiffCo", "Duff Brewery", "Gringotts Bank", "Monsters, Inc.", "Zorg Industries",
    "Bluth Company", "Pied Piper", "LexCorp", "Clamp Enterprises", "Virtucon",
    "E Corp", "Goliath National Bank", "Oceanic Airlines", "Massive Dynamic", "Roxxon Energy",
    "Veidt Enterprises", "Delos Incorporated", "Jurassic Park", "Cybertronics", "Spacely Sprockets",
    "Cogswell Cogs", "Rich Industries", "Yoyodyne Propulsion", "Sirius Cybernetics", "Polybius",
    "Big Kahuna Burger", "Los Pollos Hermanos", "Paper Street Soap Co.", "Rekall Inc.", "Nordic Airlines",
    "Yutani Corporation", "Vought International", "Hyperion Systems", "Vandelay Industries", "Prestige Worldwide",
    "GeneCo", "ACME Labs", "Buy n Large", "MegaCorp", "Omni Consumer Products",
    "Globo Gym", "Happy Toyz", "TCRI", "TGRI", "CyberLife",
    "Aperture Science", "Black Mesa", "Bendini, Lambert & Locke", "Grayson Global", "Syndicate",
    "Silver Shamrock", "Nakatomi Corporation", "Elysium", "Virtucon Industries", "Multi-National United",
    "Tricell", "Tessier-Ashpool", "Typhon Corporation", "Meditech", "HAL Systems",
    "Wolfram & Hart", "RDA Corporation", "Shinra Electric Power Company", "Hyperdyne Systems", "Blue Sun Corporation",
    "Dharma Initiative", "Kumite Corporation", "Petrox Oil", "Izon Corporation", "MetaCorp",
    "Octan Corporation", "Dinoco", "Duff Corporation", "Jupiter Mining Corporation", "Novicorp",
    "Vanilla Sky Inc.", "Future Industries", "Mighty Steel Leg Enterprises", "Goldstein & Co.", "Quantum Corp",
    "Sinclair Pharma", "Prometheus Labs", "Sunshine Desserts", "Kruger Industrial Smoothing", "Harmont & Blaine",
    "Zanatos Enterprises", "Spade & Archer", "Shady Industries", "Rust-eze", "Gekko & Co 2.0"
  ];
  
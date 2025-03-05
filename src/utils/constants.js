import {singleGirderCraneImg,doubleGirderCraneImg,gantryCranesImg,JibCranesImg,WireRopeElectricHoistImg,
    ElectricPanelsImg,GoodsLiftImg, slider1, trustImg,experienceImg,successImg ,jswIcon,ltIcon , railwayIcon,
     tataIcon ,toyotaIcon,youtubeLogo, facebookLogo,linkedInLogo,instagramLogo, mailLogo,mapLogo,gstLogo,callLogo} from "./assets";

export const clientHome = [ltIcon,railwayIcon,tataIcon,toyotaIcon,jswIcon,tataIcon,toyotaIcon,railwayIcon]


export const bgImageCaro = [slider1,slider1,slider1]
export const socialLogo = [youtubeLogo, facebookLogo,linkedInLogo,instagramLogo];

export const mapUrl = `https://maps.google.com/?q=SURVEY+NO+:+898,+003,+Harsoli+Rd,+near+PRIMARY+SCHOOL,+Kadadra,+382305`;


export const homeStats = [{img : trustImg, number : 20,numbersuffix : 'k+', name : 'Trusted Customers'}, {img : experienceImg, number : 15, numbersuffix : '+', name : 'Years of Experience'}, {img : successImg, number : 40, numbersuffix : 'k+', name : 'Successful Installations'}]

export const homeCards = [
    {
        heading : 'Download the MP Cranes Catalogue.',
        content: 'Dive Deeper into Exceptional Service & Industry-Leading Solutions.',
        button : 'DOWNLOAD'
        },
    {
        heading : 'Where Innovation Meets Expertise', 
        content: 'Learn more about MP crane and services we provide.',
        button : 'LEARN MORE'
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
            {navItem : 'Application', navPath : '/discover#applications',},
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
    {navItem : 'About Us', path : 'about-us'}, 
    {navItem : 'Services', path : 'services'}, 
    {navItem : 'Our Clients', path : 'clients'},
    {navItem : 'Certifications', path : 'certifications'},
    {navItem : 'Application', path : 'applications'},
];


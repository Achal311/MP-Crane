import { navImg1,navImg2,navImg3,navImg4,navImg5,navImg6,navImg7 } from "./assets";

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
        navImgs : [navImg1,navImg2,navImg3,navImg4,navImg5,navImg6,navImg7]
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

export const productLists = [ 
    {
        product : 'Single girder E.O.T crane', 
        productPath : 'single-girder-EOT-crane'
    }, 
    {
        product : 'Double girder E.O.T crane', 
        productPath : 'double-girder-EOT-crane'
    }, 
    {
        product : 'Gantry Cranes', 
        productPath : 'gantry-cranes'
    },
    {
        product : 'JIB Cranes', 
        productPath : 'JIB-cranes'
    },
    {
        product : 'Wire Rope Electric Hoist', 
        productPath : 'wire-rope-electric-hoist'
    },
    {
        product : 'Electric Panels', 
        productPath : 'electric-panels'
    },
    {
        product : 'Goods Lift', 
        productPath : 'goods-lift'
    },
];

export const discover = [
    {navItem : 'About Us', path : 'about-us'}, 
    {navItem : 'Services', path : 'services'}, 
    {navItem : 'Our Clients', path : 'clients'},
    {navItem : 'Certifications', path : 'certifications'},
    {navItem : 'Application', path : 'applications'},
];
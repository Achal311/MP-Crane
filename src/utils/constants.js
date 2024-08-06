export const navlists = [
    {navItem : 'Home', navPath : '/'},
    {navItem : 'Products', navPath : '/products', 
        navlists: [ 
            {navItem : 'Single girder E.O.T crane'}, 
            {navItem : 'Double girder E.O.T crane'}, 
            {navItem : 'Gantry Cranes'},
            {navItem : 'JIB Cranes'},
            {navItem : 'Wire Rope Electric Hoist'},
            {navItem : 'Electric Panels'},
            {navItem : 'Goods Lift'},
        ]
    },
    {navItem : 'Discover', navPath : '/discover',
        navlists: [ 
            {navItem : 'About Us'}, 
            {navItem : 'Services'}, 
            {navItem : 'Our Clients'},
            {navItem : 'Certifications'},
            {navItem : 'Application'},
        ]
    },
    {navItem : 'Gallery', navPath : '/gallery'},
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
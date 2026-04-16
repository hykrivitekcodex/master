// Track configuration data
export const tracks = {
    city: {
        name: 'City Road',
        description: 'Urban setting with buildings and street lights',
        groundColor: 0x333333,
        roadColor: 0x444444,
        roadWidth: 20,
        hasBuildings: true,
        hasStreetLights: true,
        hasTrees: false
    },
    highway: {
        name: 'Highway',
        description: 'Wide highway with grass and barriers',
        groundColor: 0x2d5a27,
        roadColor: 0x333333,
        roadWidth: 30,
        hasBuildings: false,
        hasStreetLights: false,
        hasTrees: true,
        hasBarriers: true
    },
    mountain: {
        name: 'Mountain Pass',
        description: 'Rocky terrain with snow-capped mountains',
        groundColor: 0x5c4033,
        roadColor: 0x555555,
        roadWidth: 15,
        hasBuildings: false,
        hasStreetLights: false,
        hasTrees: true,
        hasMountains: true,
        hasGuardRails: true
    }
};

export const trackKeys = Object.keys(tracks);

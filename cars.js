// Car configuration data
export const cars = {
    bmw: { 
        file: 'bmw-m8.glb', 
        scale: 2, 
        name: 'BMW M8 Competition',
        key: 'Key1'
    },
    ferrari: { 
        file: 'ferrari-296.glb', 
        scale: 2, 
        name: 'Ferrari 296 GTB',
        key: 'Key2'
    },
    hyundai: { 
        file: 'hyundai-veloster.glb', 
        scale: 2, 
        name: 'Hyundai Veloster Sport',
        key: 'Key3'
    },
    subaru: { 
        file: 'subaru-rally.glb', 
        scale: 2, 
        name: 'Subaru Rally Car',
        key: 'Key4'
    },
    toyota: { 
        file: 'toyota-landcruiser.glb', 
        scale: 2, 
        name: 'Toyota Land Cruiser 200',
        key: 'Key5'
    }
};

export const carKeys = Object.keys(cars);

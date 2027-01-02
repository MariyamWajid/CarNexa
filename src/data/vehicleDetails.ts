
export type VehicleDetails = {
    engine?: string;
    seating?: string;
    fuelEconomy?: string;
    priceSource?: string;
    priceEffectiveDate?: string;
    priceLastUpdated?: string;
    featuresMaintenance?: string;
};

export const vehicleDetails: Record<string, VehicleDetails> = {
    'toyota-corolla-altis-16-x': {
        engine: '1598 cc Dual VVT-i',
        seating: '5 Adults',
        fuelEconomy: '~13.5 km/L',

        priceSource: 'CarNexa Reference Dataset v1.2',
        priceEffectiveDate: '01 Dec 2026',
        priceLastUpdated: '08 Dec 2026',
    },

    'honda-civic-rs-15l': {
        priceSource: 'CarNexa Reference Dataset v1.2',
        priceEffectiveDate: '01 Dec 2026',
        priceLastUpdated: '08 Dec 2026',
    },

    'suzuki-alto-vxl-ags': {
        priceSource: 'CarNexa Reference Dataset v1.2',
        priceEffectiveDate: '01 Dec 2026',
        priceLastUpdated: '08 Dec 2026',
    },

    'corolla-cross-18-hev': {
        priceSource: 'CarNexa Reference Dataset v1.2',
        priceEffectiveDate: '01 Dec 2026',
        priceLastUpdated: '08 Dec 2026',
    },
};

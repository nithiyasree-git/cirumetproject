
export const BASE_DEFAULTS: Record<string, { virgin: number, recycled: number, cost: number }> = {
    aluminum: { virgin: 11500, recycled: 700, cost: 2200 },
    copper: { virgin: 2800, recycled: 400, cost: 8500 },
    brass: { virgin: 4200, recycled: 600, cost: 5500 },
    iron: { virgin: 1500, recycled: 250, cost: 450 },
    zinc: { virgin: 3800, recycled: 650, cost: 2800 },
    lead: { virgin: 1700, recycled: 300, cost: 2100 },
    nickel: { virgin: 13500, recycled: 1900, cost: 14000 },
    titanium: { virgin: 35000, recycled: 8000, cost: 11000 },
    tin: { virgin: 16000, recycled: 2000, cost: 26000 },
    chromium: { virgin: 9000, recycled: 1200, cost: 9500 },
    magnesium: { virgin: 19000, recycled: 2800, cost: 2500 },
    cobalt: { virgin: 8000, recycled: 1500, cost: 33000 },
    lithium: { virgin: 5000, recycled: 1000, cost: 24000 },
    manganese: { virgin: 2900, recycled: 600, cost: 2000 },
    silicon: { virgin: 7000, recycled: 1800, cost: 1800 }
};

export const ENERGY_MULT: Record<string, number> = {
    coal: 1.35, gas: 1.10, mixed: 1.00, renewable: 0.50
};

export const TRANSPORT_EF: Record<string, number> = {
    truck: 0.10, rail: 0.03, ship: 0.02, air: 0.50
};

export const SUPPLIER_DIST: Record<string, number> = {
    local: 50, regional: 300, international: 2000
};

export const CURRENCY_SYMBOL = '₹';
export const LOCALE = 'en-IN';

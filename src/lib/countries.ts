/**
 * The countries used in the book files. A new country needs a line here, otherwise the build stops and names it.
 * `name` is shown on the page, `shape` is the name in world-map-shapes.ts.
 */
const countries: Record<string, { name: string; shape: string }> = {
    Australia: { name: 'Australien', shape: 'Australia' },
    Austria: { name: 'Österreich', shape: 'Austria' },
    Belgium: { name: 'Belgien', shape: 'Belgium' },
    Canada: { name: 'Kanada', shape: 'Canada' },
    France: { name: 'Frankreich', shape: 'France' },
    Germany: { name: 'Deutschland', shape: 'Germany' },
    'Great Britain': { name: 'Großbritannien', shape: 'United Kingdom' },
    India: { name: 'Indien', shape: 'India' },
    Iran: { name: 'Iran', shape: 'Iran' },
    Japan: { name: 'Japan', shape: 'Japan' },
    Poland: { name: 'Polen', shape: 'Poland' },
    Russia: { name: 'Russland', shape: 'Russia' },
    Serbia: { name: 'Serbien', shape: 'Serbia' },
    Slovakia: { name: 'Slowakei', shape: 'Slovakia' },
    Sweden: { name: 'Schweden', shape: 'Sweden' },
    USA: { name: 'USA', shape: 'United States of America' },
    Zimbabwe: { name: 'Simbabwe', shape: 'Zimbabwe' }
};

export function findCountry(key: string) {
    const country = countries[key];
    if (!country) throw new Error(`Add the country "${key}" to src/lib/countries.ts`);
    return country;
}

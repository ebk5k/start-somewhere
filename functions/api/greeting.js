// functions/api/greeting.js
// Runs on EdgeOne Pages Edge Functions (V8 runtime, Web Standard APIs).

const DESTINATIONS = [
  { name: 'Indonesia', lat: -0.5897, lon: 130.1 },
  { name: 'France', lat: 43.9493, lon: 5.0 },
  { name: 'Iceland', lat: 64.1466, lon: -21.9426 },
  { name: 'Egypt', lat: 29.9792, lon: 31.1342 },
]

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)))
}

export function onRequestGet({ request }) {
  const geo = (request.eo && request.eo.geo) || {}
  const { countryName, cityName, latitude, longitude } = geo

  const from =
    cityName && countryName
      ? `${cityName}, ${countryName}`
      : countryName || 'anywhere'

  let nearest = null
  let distanceKm = null

  if (typeof latitude === 'number' && typeof longitude === 'number') {
    let best = Infinity
    for (const d of DESTINATIONS) {
      const km = haversineKm(latitude, longitude, d.lat, d.lon)
      if (km < best) {
        best = km
        nearest = d.name
      }
    }
    distanceKm = best
  }

  const message = `Begin from ${from}. Start now.`

  return new Response(JSON.stringify({ from, nearest, distanceKm, message }), {
    headers: {
      'content-type': 'application/json; charset=UTF-8',
      'access-control-allow-origin': '*',
      'cache-control': 'public, max-age=60',
    },
  })
}

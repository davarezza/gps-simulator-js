$(document).ready(function () {
    const map = L.map('map').setView([-7.9666, 112.6326], 13)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {}).addTo(map)

    const vehicleCount = 3
    const vehicleMarkers = {}
    const baseArea = [-7.957, 112.615]

    function randomMovement(lat, lon) {
        const dLat = (Math.random() - 0.5) * 0.005
        const dLon = (Math.random() - 0.5) * 0.005
        return [lat + dLat, lon + dLon]
    }

    function generateVehicles() {
        $.each([1, 2, 3], function (_, id) {
            const lat = baseArea[0] + (Math.random() - 0.5) * 0.02
            const lon = baseArea[1] + (Math.random() - 0.5) * 0.02
            const speed = (48 + Math.random() * 4).toFixed(1)

            vehicleMarkers[id] = {
                id,
                lat,
                lon,
                speed,
                marker: L.marker([lat, lon])
                    .addTo(map)
                    .bindPopup("Kendaraan " + id)
            }
        })

        $('#totalVehicles').text(vehicleCount)
    }

    function updateVehicleTable() {
        let totalSpeed = 0
        let html = ''

        $.each(vehicleMarkers, function (id, v) {
            totalSpeed += parseFloat(v.speed)

            html += `
                <tr class="border-b">
                    <td class="p-2">${v.id}</td>
                    <td class="p-2">${v.lat.toFixed(5)}</td>
                    <td class="p-2">${v.lon.toFixed(5)}</td>
                    <td class="p-2">${v.speed} km/jam</td>
                </tr>
            `
        })

        $('#vehicleTable').html(html)

        const avg = (totalSpeed / vehicleCount).toFixed(1)
        $('#avgSpeed').text(avg + " km/jam")
    }

    function updateSimulation() {
        $.each(vehicleMarkers, function (id, v) {
            const pos = randomMovement(v.lat, v.lon)
            v.lat = pos[0]
            v.lon = pos[1]
            v.speed = (48 + Math.random() * 4).toFixed(1)

            v.marker.setLatLng([v.lat, v.lon])
        })

        updateVehicleTable()
    }

    generateVehicles()
    updateVehicleTable()
    setInterval(updateSimulation, 2000)
})
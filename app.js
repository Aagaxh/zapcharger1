// DOM Elements
const stationContainer = document.getElementById('station-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('location-input');
const searchBtn = document.getElementById('search-btn');

// Modal Elements
const modal = document.getElementById('reservation-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalStationName = document.getElementById('modal-station-name');
const modalStationLocation = document.getElementById('modal-station-location');
const modalTimeSlots = document.getElementById('modal-time-slots');
const confirmResBtn = document.getElementById('confirm-reservation');

let currentFilter = 'All';
let selectedStation = null;
let selectedTimeSlot = null;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderStations(stationsData);
    setupEventListeners();
});

// Setup Events
function setupEventListeners() {
    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            currentFilter = e.target.textContent;
            filterAndRenderStations();
        });
    });

    // Search
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.toLowerCase();
        const filtered = stationsData.filter(station =>
            station.name.toLowerCase().includes(query) ||
            station.location.toLowerCase().includes(query)
        );
        renderStations(filtered);
    });

    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchBtn.click();
    });

    // Modal Events
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    confirmResBtn.addEventListener('click', () => {
        if (selectedStation && selectedTimeSlot) {
            // Simulate API call for reservation
            confirmResBtn.textContent = 'Confirming...';
            setTimeout(() => {
                alert(`Reservation confirmed!\nStation: ${selectedStation.name}\nTime: ${selectedTimeSlot}`);
                closeModal();
                confirmResBtn.textContent = 'Confirm Reservation';
            }, 1000);
        }
    });
}

// Rendering
function filterAndRenderStations() {
    let filtered = stationsData;

    if (currentFilter === 'Fast Charging') {
        filtered = stationsData.filter(s => s.fastCharging);
    } else if (currentFilter === 'Available Now') {
        filtered = stationsData.filter(s => s.status === 'Available');
    }

    renderStations(filtered);
}

function renderStations(stations) {
    stationContainer.innerHTML = '';

    if (stations.length === 0) {
        stationContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No stations found matching your criteria.</p>';
        return;
    }

    stations.forEach((station, index) => {
        const statusClass = station.status === 'Available' ? '' :
            (station.status === 'High Wait' ? 'high-wait' : 'full');

        const card = document.createElement('div');
        card.className = 'station-card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="station-header">
                <div>
                    <h3 class="station-title">${station.name}</h3>
                    <span class="station-distance">${station.distance}</span>
                </div>
                <span class="station-badge ${statusClass}">${station.status}</span>
            </div>
            
            <div class="station-info">
                <div class="info-row">
                    <span><i class="fas fa-map-marker-alt info-icon"></i> Location</span>
                    <span>${station.location}</span>
                </div>
                <div class="info-row">
                    <span><i class="fas fa-clock info-icon"></i> Wait Time</span>
                    <span style="color: ${station.status === 'High Wait' ? 'var(--warning-color)' : (station.status === 'Full' ? 'var(--danger-color)' : 'var(--success-color)')}">${station.waitTime}</span>
                </div>
                <div class="info-row">
                    <span><i class="fas fa-charging-station info-icon"></i> Speed</span>
                    <span>${station.fastCharging ? 'Fast DC (150kW)' : 'Level 2 (22kW)'}</span>
                </div>
                <div class="info-row">
                    <span><i class="fas fa-bolt info-icon"></i> Rate</span>
                    <span>${station.pricePerKwh}/kWh</span>
                </div>
                <div class="info-row">
                    <span><i class="fas fa-parking info-icon"></i> Availability</span>
                    <span>${station.availableSlots}/${station.totalSlots} Slots</span>
                </div>
            </div>
            
            <div class="card-actions">
                <button class="secondary-btn" onclick="openDirections(${station.id})">Directions</button>
                <button class="primary-btn" onclick="openReservationModal(${station.id})" ${station.status === 'Full' ? 'disabled' : ''}>
                    ${station.status === 'Full' ? 'Station Full' : 'Reserve Slot'}
                </button>
            </div>
        `;

        stationContainer.appendChild(card);
    });
}

// Modal Logic
window.openReservationModal = function (stationId) {
    selectedStation = stationsData.find(s => s.id === stationId);
    if (!selectedStation) return;

    modalStationName.textContent = selectedStation.name;
    modalStationLocation.textContent = selectedStation.location;

    // Render time slots
    modalTimeSlots.innerHTML = '';
    selectedTimeSlot = null;
    confirmResBtn.disabled = true;

    selectedStation.timeSlots.forEach(time => {
        const btn = document.createElement('button');
        btn.className = 'time-slot-btn';
        btn.textContent = time;

        // Randomly disable some slots for realism
        if (Math.random() < 0.3) {
            btn.disabled = true;
        } else {
            btn.addEventListener('click', () => selectTimeSlot(time, btn));
        }

        modalTimeSlots.appendChild(btn);
    });

    modal.classList.remove('hidden');
};

function selectTimeSlot(time, btnElement) {
    selectedTimeSlot = time;

    // Update UI
    document.querySelectorAll('.time-slot-btn').forEach(b => b.classList.remove('selected'));
    btnElement.classList.add('selected');

    // Enable confirmed button
    confirmResBtn.disabled = false;
}

function closeModal() {
    modal.classList.add('hidden');
    selectedStation = null;
    selectedTimeSlot = null;
}

window.openDirections = function (stationId) {
    const station = stationsData.find(s => s.id === stationId);
    if (station) {
        alert(`Opening maps to route you to ${station.name}...`);
    }
}

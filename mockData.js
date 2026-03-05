// Mock data for EV charging stations
const stationsData = [
    {
        id: 1,
        name: "EcoCharge Hub - Downtown",
        location: "123 Main St, City Center",
        distance: "1.2 km",
        status: "Available", // Available, High Wait, Full
        waitTime: "No wait",
        fastCharging: true,
        availableSlots: 4,
        totalSlots: 10,
        pricePerKwh: "$0.35",
        timeSlots: ["14:00", "14:30", "15:00", "15:30", "16:00"]
    },
    {
        id: 2,
        name: "VoltStation West",
        location: "45 West Avenue, Business Park",
        distance: "2.5 km",
        status: "High Wait",
        waitTime: "15 mins",
        fastCharging: true,
        availableSlots: 1,
        totalSlots: 8,
        pricePerKwh: "$0.40",
        timeSlots: ["15:30", "16:00", "16:30", "17:00", "17:30"]
    },
    {
        id: 3,
        name: "GreenGrid Mall EV",
        location: "Level 1 Parking, Mega Mall",
        distance: "3.8 km",
        status: "Full",
        waitTime: "45 mins",
        fastCharging: false,
        availableSlots: 0,
        totalSlots: 15,
        pricePerKwh: "$0.25",
        timeSlots: ["17:00", "17:30", "18:00", "18:30"]
    },
    {
        id: 4,
        name: "ZapCharger Express",
        location: "Highway 101, Exit 24",
        distance: "5.0 km",
        status: "Available",
        waitTime: "No wait",
        fastCharging: true,
        availableSlots: 6,
        totalSlots: 6,
        pricePerKwh: "$0.45",
        timeSlots: ["14:00", "14:30", "15:00", "15:30"]
    },
    {
        id: 5,
        name: "Community Charge Plaza",
        location: "88 Community Park Dr",
        distance: "1.5 km",
        status: "Available",
        waitTime: "No wait",
        fastCharging: false,
        availableSlots: 3,
        totalSlots: 5,
        pricePerKwh: "$0.20",
        timeSlots: ["14:30", "15:00", "15:30", "16:00", "16:30"]
    },
    {
        id: 6,
        name: "Tech Hub EV Ports",
        location: "Innovation Blvd, Cyber City",
        distance: "4.2 km",
        status: "High Wait",
        waitTime: "20 mins",
        fastCharging: true,
        availableSlots: 2,
        totalSlots: 12,
        pricePerKwh: "$0.38",
        timeSlots: ["16:00", "16:30", "17:00", "17:30", "18:00"]
    }
];

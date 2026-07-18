const captainModel = require('../models/captain.model');    

module.exports.createCaptain = async ({
    firstname, lastname, email, password, color, plateNumber, capacity, vehicleType
}) => {
    if (!firstname || !color || !email || !password || !plateNumber || !capacity || !vehicleType) {
        throw new Error('Missing required fields');
    }
    const captain = captainModel.create({
        fullname: {
            firstname,
            lastname
        },
        email,
        password,
        vehicle: {
            color,
            plateNumber,
            capacity,
            vehicleType 
        }
    })

    return captain;
        
}
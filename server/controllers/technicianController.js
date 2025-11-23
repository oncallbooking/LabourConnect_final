const Technician = require('../models/Technician');

exports.listTechnicians = async (req, res, next) => {
  try {
    const techs = await Technician.find();
    res.json(techs);
  } catch(err){ next(err); }
};

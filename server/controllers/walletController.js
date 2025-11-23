const Wallet = require('../models/Wallet');

exports.getWallet = async (req, res, next) => {
  try {
    const wallet = await Wallet.findOne({ user: req.params.userId });
    res.json(wallet || {});
  } catch(err){ next(err); }
};

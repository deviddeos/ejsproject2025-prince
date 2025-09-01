const User = require('./models/User');
const bcrypt = require('bcrypt');
async function makeAdmin() {
    try {

        let user = await User.findOne({ email: 'princeadmin@gmail.com' });
        if (user) {
            console.log('Admin Updated...');
        } else {
            user = new User();
            user.firstName = 'Prince';
            user.lastName = 'Gupta';
            user.email = 'princeadmin@gmail.com';
            let encryptredPassword = bcrypt.hashSync('prince123', 10);
            user.password = encryptredPassword;
            user.userType = 'admin';
            await user.save();
            console.log('Admin Saved Successfully....');
        } 

    } catch (error) {
        console.log(error);
    }
}
module.exports = makeAdmin
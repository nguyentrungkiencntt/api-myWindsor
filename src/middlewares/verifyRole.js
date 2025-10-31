class VerifyRole {
    verifyTeacher(req, res, next) {
        if (req.user.role_user === 'R2') {
            res.status(200).json(req.user);
            // setTimeout(() => {
                res.redirect('/teachers');
            // }, 5000)
        }
        next();
    }

    verifyStudent(req, res, next) {
        if (req.user.role_user === 'R3') {
            res.status(200).json(req.user);
            // setTimeout(() => {
                res.redirect('/students');
            // }, 5000)
        }
        next();
    }

    verifyParent(req, res) {
        res.status(200).json(req.user);
        // setTimeout(() => {
            res.redirect('/parents');
        // }, 5000)
    }

}

module.exports = new VerifyRole();
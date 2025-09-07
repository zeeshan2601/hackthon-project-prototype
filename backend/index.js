require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();

const connectDB = require('./src/config/db.config.js');
connectDB();


//middlewares
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// importing routes

const authRoutes = require("./src/routes/auth.routes.js");
const donorRoutes = require("./src/routes/donor.routes.js");
const recipientRoutes = require("./src/routes/recipient.routes.js");
const requestRoutes = require("./src/routes/request.routes.js");
const notificationRoutes = require("./src/routes/notification.routes.js");

//const authRoutes = require('./src/routes/auth.routes.js');


// routes
app.use("/auth", authRoutes);
app.use("/donors", donorRoutes);
app.use("/recipients", recipientRoutes);
app.use("/requests", requestRoutes);
app.use("/notifications", notificationRoutes);

//app.use('/api/auth', authRoutes);


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});


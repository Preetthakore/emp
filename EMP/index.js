require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/db/db");

const Employee = require("./src/model/empSchema");
const Leave = require("./src/model/leaveSchema");
const Announcement = require("./src/model/announcementSchema");
const Task =
  require(
    "./src/model/taskSchema"
  );
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


connectDB();



// =======================
// AUTH MIDDLEWARE
// =======================

app.post("/create-admin", async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(
      "123456",
      10
    );

    const admin = await Employee.create({
      empName: "Admin",
      empEmail: "admin@gmail.com",
      password: hashedPassword,
      role: "admin",
    });

    res.status(201).json({
      message: "Admin Created",
      admin,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "Please Login First",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.SECRET_KEY
    );

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};


// =======================
// ADMIN MIDDLEWARE
// =======================

const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin Access Only",
    });
  }

  next();
};



// =======================
// LOGIN
// =======================

app.post("/login", async (req, res) => {
  try {
    const { empEmail, password } = req.body;

    const emp = await Employee.findOne({
      empEmail,
    });

    if (!emp) {
      return res.status(404).json({
        message: "Employee Not Found",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      emp.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: emp._id,
        role: emp.role,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "1d",
      }
    );

    res.cookie("token", token);

    res.status(200).json({
      message: "Login Successful",
      token,
      emp,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});


// =======================
// ADMIN ADD EMPLOYEE
// =======================

app.post(
  "/employee/add",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const {
        empName,
        empEmail,
        password,
        role,
      
      } = req.body;

      const existingEmp =
        await Employee.findOne({
          empEmail,
        });

      if (existingEmp) {
        return res.status(400).json({
          message:
            "Email Already Exists",
        });
      }

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

      const emp =
        await Employee.create({
          empName,
          empEmail,
          password:
            hashedPassword,
          role,
          
          employeeCode:
    "EMP" +
    Math.floor(
      1000 + Math.random() * 9000
    ),
        });

      res.status(201).json({
        message:
          "Employee Added",
        emp,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// ADMIN GET ALL EMPLOYEES
// =======================

app.get(
  "/employees",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const employees =
        await Employee.find();

      res.status(200).json(
        employees
      );
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// ADMIN GET SINGLE EMPLOYEE
// =======================

app.get(
  "/employee/:id",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const emp =
        await Employee.findById(
          req.params.id
        );

      if (!emp) {
        return res.status(404).json({
          message:
            "Employee Not Found",
        });
      }

      res.status(200).json(emp);
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// ADMIN UPDATE EMPLOYEE
// =======================

app.put(
  "/update/:id",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const updateData = {
        ...req.body,
      };

      if (
        req.body.password
      ) {
        updateData.password =
          await bcrypt.hash(
            req.body.password,
            10
          );
      }

      const emp =
        await Employee.findByIdAndUpdate(
          req.params.id,
          updateData,
          { new: true }
        );

      res.status(200).json({
        message:
          "Employee Updated",
        emp,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);

// =======================
// ADMIN DELETE EMPLOYEE
// =======================

app.delete(
  "/delete/:id",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      await Employee.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        message:
          "Employee Deleted",
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// EMPLOYEE PROFILE
// =======================

app.get(
  "/profile",
  auth,
  async (req, res) => {
    try {
      const emp =
        await Employee.findById(
          req.user.id
        );

      res.status(200).json(emp);
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// UPDATE OWN PROFILE
// =======================

app.put(
  "/profile",
  auth,
  async (req, res) => {
    try {
      const emp =
        await Employee.findByIdAndUpdate(
          req.user.id,
          req.body,
          { new: true }
        );

      res.status(200).json({
        message:
          "Profile Updated",
        emp,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// APPLY LEAVE
// =======================

app.post(
  "/leave/apply",
  auth,
  async (req, res) => {
    try {
      const {
        reason,
        startDate,
        endDate,
      } = req.body;

      const leave =
        await Leave.create({
          employeeId:
            req.user.id,
          reason,
          startDate,
          endDate,
        });

      res.status(201).json({
        message:
          "Leave Applied",
        leave,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// VIEW OWN LEAVES
// =======================

app.get(
  "/my-leaves",
  auth,
  async (req, res) => {
    try {
      const leaves =
        await Leave.find({
          employeeId:
            req.user.id,
        });

      res.status(200).json(
        leaves
      );
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// ADMIN VIEW ALL LEAVES
// =======================

app.get(
  "/leaves",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const leaves =
        await Leave.find()
          .populate(
            "employeeId",
            "empName empEmail"
          );

      res.status(200).json(
        leaves
      );
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// APPROVE LEAVE
// =======================

app.put(
  "/leave/approve/:id",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const leave =
        await Leave.findByIdAndUpdate(
          req.params.id,
          {
            status:
              "Approved",
          },
          {
            new: true,
          }
        );

      res.status(200).json({
        message:
          "Leave Approved",
        leave,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


// =======================
// REJECT LEAVE
// =======================

app.put(
  "/leave/reject/:id",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const leave =
        await Leave.findByIdAndUpdate(
          req.params.id,
          {
            status:
              "Rejected",
          },
          {
            new: true,
          }
        );

      res.status(200).json({
        message:
          "Leave Rejected",
        leave,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


app.post(
  "/announcement",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const {
        title,
        message,
      } = req.body;

      const announcement =
        await Announcement.create({
          title,
          message,
        });

      res.status(201).json({
        message:
          "Announcement Created",
        announcement,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


app.get(
  "/announcements",
  auth,
  async (req, res) => {
    try {
      const announcements =
        await Announcement.find()
          .sort({
            createdAt: -1,
          });

      res.status(200).json(
        announcements
      );
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


app.delete(
  "/announcement/:id",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      await Announcement.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        message:
          "Announcement Deleted",
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);

app.post(
  "/task",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const {
        employeeId,
        title,
        description,
      } = req.body;

      const task =
        await Task.create({
          employeeId,
          title,
          description,
        });

      res.status(201).json({
        message:
          "Task Assigned",
        task,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);

app.get(
  "/tasks",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      const tasks =
        await Task.find()
          .populate(
            "employeeId",
            "empName empEmail"
          );

      res.status(200).json(
        tasks
      );
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


app.get(
  "/my-tasks",
  auth,
  async (req, res) => {
    try {
      const tasks =
        await Task.find({
          employeeId:
            req.user.id,
        });

      res.status(200).json(
        tasks
      );
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);

app.put(
  "/task/:id",
  auth,
  async (req, res) => {
    try {
      const task =
        await Task.findByIdAndUpdate(
          req.params.id,
          {
            status:
              req.body.status,
          },
          {
            new: true,
          }
        );

      res.status(200).json({
        message:
          "Task Updated",
        task,
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);


app.delete(
  "/task/:id",
  auth,
  adminOnly,
  async (req, res) => {
    try {
      await Task.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        message:
          "Task Deleted",
      });
    } catch (error) {
      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);

app.listen(5000, () => {
  console.log(
    "Server Started On Port 5000"
  );
});
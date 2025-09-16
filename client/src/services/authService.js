import { userLogin, userRegister } from "../redux/features/auth/authActions";
import store from "../redux/store";

// ------------------ LOGIN ------------------
export const handleLogin = (e, email, password, role) => {
  e.preventDefault();
  try {
    if (!role || !email || !password) {
      return alert("⚠️ Please provide all fields");
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return alert("⚠️ Please enter a valid email address");
    }

    // Password validation
    if (password.length < 6) {
      return alert("⚠️ Password must be at least 6 characters long");
    }

    store.dispatch(userLogin({ email, password, role }));
  } catch (error) {
    console.log(error);
  }
};

// ------------------ REGISTER ------------------
export const handleRegister = (
  e,
  name,
  role,
  email,
  password,
  phone,
  organisationName,
  address,
  hospitalName,
  website
) => {
  e.preventDefault();
  try {
    if (
      !name ||
      !role ||
      !email ||
      !password ||
      !phone ||
      !organisationName ||
      !address
    ) {
      return alert("⚠️ Please provide all required fields");
    }

    // Phone number must be exactly 10 digits
    if (!/^[0-9]{10}$/.test(phone)) {
      return alert("⚠️ Phone number must be exactly 10 digits");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return alert("⚠️ Please enter a valid email address");
    }

    // Password validation
    if (password.length < 6) {
      return alert("⚠️ Password must be at least 6 characters long");
    }

    store.dispatch(
      userRegister({
        name,
        role,
        email,
        password,
        phone,
        organisationName,
        address,
        hospitalName,
        website,
      })
    );
  } catch (error) {
    console.log(error);
  }
};

// App
import HomeScreen from "./App/HomeScreen/HomeScreen";

// Auth
import LoginScreen from "./Auth/LoginScreen/LoginScreen";
import SplashScreen from "./Auth/SplashScreen/SplashScreen";

const AllScreens = {
    // AUTH
    Login: "Login",
    Signup: "Signup",
    Splash: "Splash",

    // APP
    Home: "Home",
}

const Screen = {
    name: AllScreens,
    App: {
        HomeScreen,
    },
    Auth: {
        LoginScreen,
        SplashScreen,
    },
};

export default Screen;
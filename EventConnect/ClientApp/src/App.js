import React, { Component } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./AppRoutes"; // Importujemy AppRoutes z osobnego pliku
import Home from "./pages/Home";

export default class App extends Component {
  static displayName = App.name;

  render() {
    return (
      <>
        <AppRoutes />
      </>
    );
  }
}

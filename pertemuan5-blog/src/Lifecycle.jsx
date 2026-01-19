import { Component } from "react";

export default class Lifecycle extends Component {
  constructor(props) {
    super(props);
    console.log("1. Constructor: komponen dibuat");
    this.state = {
      count: 0,
    };
  }

  componentDidMount() {
    console.log("componentDidMount: komponen sudah dirender ke DOM");

    //   Perubahan pada DOM: Mengubah text button, warna text dan background
    // button setelah komponen dimount
    document.getElementById("btn").textContent = "klik untuk ditambah";
    document.getElementById("btn").style.backgroundColor = "#3674B5";
    document.getElementById("btn").style.color = "#fff";

    this.interval = setInterval(() => {
       console.log("Count sekarang", this.state.count);
        
    }, 1000);
  }
  componentDidUpdate(prevProps, prevState) {
    console.log(
      "3. componentDidUpdate: komponen diperbarui",
      prevState.count,
      "->",
      this.state.count
    );
  }

  componentWillUnmount() {
    console.log("4. componentWillUnmount: Komponen akan dihapus");
    clearInterval(this.interval);
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    console.log("render: komponen sedang dirender");

    return (
      <div>
        <h2>React Lifecycle</h2>
        <p>Count : {this.state.count}</p>
        <button id="btn" onClick={this.increment}></button>
      </div>
    );
  }
}

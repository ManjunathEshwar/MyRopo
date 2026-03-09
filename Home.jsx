import { Component } from "react";

export default class Home extends Component {
    render() {
        return (
            <>
            <h1>Home component: {this.props.name}</h1>
            <h1>Home component: {this.props.age}</h1>
            </>
        )
    }
}
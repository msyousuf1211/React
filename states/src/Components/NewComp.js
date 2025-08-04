import React, { Component } from "react";
import bellA from "../bellA.png";
import bellB from "../bellB.png"; 
class NewComp extends Component{
    constructor(props) {
        super(props);
        this.state = {
            message: "subscribe to my channel",
            sub:"subscribe",
            imageURL:bellA
        };
    }
    styles = {
        fontStyle: "bold",
        color: "green"
    };

    Buttonchange = () => {
        this.setState({
            message: "hit the bell icon to subscribe",
            sub: "subscribed"
        });
    };
    imageChange=()=>{
        this.setState({
            imageURL:bellB,
            message:"thankyou happy learning"

        })
    }
    render() {
        return (
            <div className="App">
                <h3 style = {this.styles}>{this.state.message}</h3>
                <button onClick= {this.Buttonchange}> {this.state.sub}</button>
                <p/>
                <img style={{width:"30px",height:"30px"}} src={this.state.imageURL} onClick={this.imageChange} alt="bell icon" />

            </div>
        );
    }
}
export default NewComp;
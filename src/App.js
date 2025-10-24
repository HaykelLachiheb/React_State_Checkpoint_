import React, { Component } from "react";
import { Container, Card, Button, Image, Badge } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Haykel Lachiheb",
        bio: "Creative Frontend Developer passionate about React ✨",
      imgSrc: "https://media.licdn.com/dms/image/v2/D4D35AQEc2CnsQSyMJQ/profile-framedphoto-shrink_800_800/profile-framedphoto-shrink_800_800/0/1720443315680?e=1761948000&v=beta&t=9gZZ4Iyy2FKzk9cKsqKr41Yc3vwJ3Zn_8W1MbA3xDNU",


        profession: "React Developer",
      },
      shows: false,
      mountedTime: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows, mountedTime } = this.state;

    return (
      <Container className="App d-flex flex-column align-items-center justify-content-center min-vh-100 text-center">
        {/* BIG Control Card */}
        <Card className="control-card p-5 mb-5 shadow-lg d-flex flex-column align-items-center justify-content-center">
          <Button
            variant="warning"
            className="toggle-btn mb-4"
            onClick={this.toggleShow}
          >
            {shows ? "Hide Profile" : "Show Profile"}
          </Button>
          <Badge bg="info" className="timer-text">
            Mounted for {mountedTime} sec
          </Badge>
        </Card>

        {/* Profile Card */}
        {shows && (
          <Card className="profile-card p-4 shadow-lg">
            <Image
              src={Person.imgSrc}
              roundedCircle
              className="profile-img "
            />
            <Card.Body>
              <Card.Title className="name">{Person.fullName}</Card.Title>
              <Card.Subtitle className="mb-3 profession">
                {Person.profession}
              </Card.Subtitle>
              <Card.Text className="bio">{Person.bio}</Card.Text>
            </Card.Body>
          </Card>
        )}
      </Container>
    );
  }
}

export default App;

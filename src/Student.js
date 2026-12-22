
import React from 'react';

class StudentRow extends React.Component {
    render() {
        const stud = this.props.stud;
        return (
            <tr>
                <td>{stud.slno}</td>
                <td>{stud.name}</td>
                <td>{stud.usn}</td>
                <td>{stud.tmarks}</td>
            </tr>
        );
    }
}

class StudentsTable extends React.Component {
    render() {
        return (
            <table border="1">
                <tr>
                    <th>Sl No</th>
                    <th>Student Name</th>
                    <th>USN</th>
                    <th>Total Marks</th>
                </tr>

                {this.props.studlist.map(stud =>
                    <StudentRow key={stud.slno} stud={stud} />
                )}
            </table>
        );
    }
}

class StudentAddSubmit extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            usn: '',
            tmarks: ''
        };
    }

    handleSubmit = (e) => {
        e.preventDefault();

        const stud = {
            name: this.state.name,
            usn: this.state.usn,
            tmarks: this.state.tmarks
        };

        this.props.addStudent(stud);

        this.setState({
            name: '',
            usn: '',
            tmarks: ''
        });
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit}>
                <input
                    placeholder="Name"
                    value={this.state.name}
                    onChange={(e) => this.setState({ name: e.target.value })}
                    required
                />

                <input
                    placeholder="USN"
                    value={this.state.usn}
                    onChange={(e) => this.setState({ usn: e.target.value })}
                    required
                />

                <input
                    placeholder="Total Marks"
                    type="number"
                    value={this.state.tmarks}
                    onChange={(e) => this.setState({ tmarks: e.target.value })}
                    required
                />

                <button type="submit">Add</button>
            </form>
        );
    }
}

class StudentListTable extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            newStudList: [
                { slno: 1, name: 'stud1', usn: 'rvce1', tmarks: 150 },
                { slno: 2, name: 'stud2', usn: 'rvce2', tmarks: 145 }
            ]
        };
    }

    addStudent = (stud) => {
        const list = this.state.newStudList;

        const newStud = {
            slno: list.length + 1,
            name: stud.name,
            usn: stud.usn,
            tmarks: stud.tmarks
        };

        this.setState({
            newStudList: [...list, newStud]
        });
    };

    render() {
        return (
            <div>
                <StudentsTable studlist={this.state.newStudList} />

                <hr />

                <StudentAddSubmit addStudent={this.addStudent} />
            </div>
        );
    }
}

export default StudentListTable;

//npx create-react-app program4
//cd program4
//├── src/
//   ├── Student.js
//   ├── App.js
//   ├── App.css
//   ├── index.js
//   └── index.css

//npm start (final command)

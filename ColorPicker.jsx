import {useState} from 'react'

function ColorPicker () {

    const [color, setColour] = useState ("#FFFFFF")

    function changeColour (event) {
        setColour (event.target.value)
    }

    return (
        <div className = "colour-picker-container">

            <h1>Colour Picker : </h1>

            <div className = "colour-display" style = {{backgroundColor: color}}>
                <p>Selected Colour: {color}</p>
                </div>

            <label>Select a Colour: </label>
            <input type = "color" value = {color} onChange = {changeColour}></input>

          
        </div>       
    )
}

export default ColorPicker
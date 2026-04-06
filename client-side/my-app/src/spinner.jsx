import plateicon from './plateicon.png'
import svgicon from './svgicon.svg'


const Spinner = () => {
  return (
    <div id='spinner-container'>
      <img src={svgicon} alt="loading" width={88} id='loader'/>
    </div>
  )
}

export default Spinner
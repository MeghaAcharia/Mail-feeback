import { useState ,useRef} from "react";
import * as XLSX from 'xlsx';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import logo from '../images/SIEMENS2.jpg';

function App() {

  // onchange states
  const [excelFile, setExcelFile] = useState(null);
  const [typeError, setTypeError] = useState(null);

  // submit state
  const [excelData, setExcelData] = useState(null);

  // onchange event
  const handleFile=(e)=>{
    let fileTypes = ['application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','text/csv'];
    let selectedFile = e.target.files[0];
    if(selectedFile){
      if(selectedFile&&fileTypes.includes(selectedFile.type)){
        setTypeError(null);
        let reader = new FileReader();
        reader.readAsArrayBuffer(selectedFile);
        reader.onload=(e)=>{
          setExcelFile(e.target.result);
        }
      }
      else{
        setTypeError('Please select only excel file types');
        setExcelFile(null);
      }
    }
    else{
      console.log('Please select your file');
    }
  }
  
  // submit event
  const handleFileSubmit=(e)=>{
    e.preventDefault();
    if(excelFile!==null){
      const workbook = XLSX.read(excelFile,{type: 'buffer'});
      const worksheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[worksheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);
      setExcelData(data.slice(0,10));
    }
  }
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_5zwqebj', 'template_vftvag3', form.current, '2fbOCpi4zjXXZTlSo')
      .then((result) => {
          console.log(result.text);
      }, (error) => {
          console.log(error.text);
      });
  };

  return (
    <div id='main'>
        <div>
        <nav>
            <Link to='/app' className='logo'smooth={true} duration={2000}>
                <img src={logo} alt='logo'/>
            </Link>
            <input className='menu-btn' type='checkbox' id='menu-btn'/>
            <label className='menu-icon' for='menu-btn'>
                <span className='nav-icon'></span>
            </label>
            <ul className='menu'>
                <li><Link to='/' className='active' >Home</Link></li>
                <li><Link to='/' >Features</Link></li>
                <li><Link to='/' >services</Link></li>
                <li><Link to='/'>Reach Us</Link></li>
            </ul>
            <Link  className='hey'></Link>
        </nav>
    </div>
    <div className='form2'>

      {/* form */}
      <form ref={form} onSubmit={handleFileSubmit}>
        <input type="file" className='form-control' required onChange={handleFile} />
        <button type="submit" className='btn btn-success btn-md'>VIEW</button>
        {typeError&&(
          <div className='alert alert-danger' role="alert">{typeError}</div>
        )}
      </form>
      

      {/* view data */}
      <div className='viewer'>
        {excelData?(
          <div className="table-responsive">
            <table className="table">

              <thead>
                <tr>
                  {Object.keys(excelData[0]).map((key)=>(
                    <th key={key}>{key}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {excelData.map((individualExcelData, index)=>(
                  <tr key={index}>
                    {Object.keys(individualExcelData).map((key)=>(
                      <td key={key}>{individualExcelData[key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        ):(
          <div>No File is uploaded yet!</div>
        )}
      </div>
      <form ref={form} onSubmit={sendEmail}>
            <input type="submit" value="Send" className='f-btn'/>
      </form>
    </div>
    
    </div>
  );
}

export default App;
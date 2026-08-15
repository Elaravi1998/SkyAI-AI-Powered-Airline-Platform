import { Form, FormGroup, Label, Input, Container } from 'reactstrap';
 

function Hydform(){
  return(
    <Container>
      <Form id="hydform">
  <h3>Filter</h3>
  <h5>Where to Fly</h5>
  <FormGroup>
    <Label for="exampleFrom">
      From
    </Label><br/>
    
    <Input style={{border:"hidden", borderBottom:"solid"}} id="exampleFrom" name="text" placeholder="From" type="text"/>
  </FormGroup>
  <FormGroup>
    <Label for="exampleText">
      To
   </Label><br/>
   
    <Input style={{border:"hidden", borderBottom:"solid"}} id="exampleText" name="text" placeholder="Destination" type="text" />
  </FormGroup>

<FormGroup tag="fieldset">
    <legend>
      Type of Trip
    </legend>
    <FormGroup check>
      <Input name="radio1" type="radio"/>Round Trip
      
      
    </FormGroup>
    <FormGroup check>
      <Input name="radio1" type="radio"/>Oneway Trip
      
      
    </FormGroup>
        </FormGroup>
    <FormGroup>
    <h5>Stops</h5>
    <FormGroup check>
      <Input name="checkbox" type="checkbox"/>
      <Label check>
        Nonstop Only
      </Label>
    </FormGroup>
    <h5>Activities</h5>
    <FormGroup check>
  
      <Input name="checkbox1" type="checkbox"/>
      <Label check>
        Select All
      </Label>
      </FormGroup>
      <FormGroup check>
      <Input name="checkbox1" type="checkbox"/>
      <Label check>
        Beach
      </Label>
      </FormGroup>
      <FormGroup check>
      <Input name="checkbox1" type="checkbox"/>
      <Label check>
        Finedining
      </Label>
      </FormGroup>
      <FormGroup check>
      <Input name="checkbox1" type="checkbox"/>
      <Label check>
        Golf
      </Label>
    </FormGroup>
  </FormGroup>

  <FormGroup tag="fieldset">
    <h5>Airline</h5>
    <FormGroup check>
      <Input name="radio2" type="radio"/>
      {' '}
      <Label check>
        All Partner
      </Label>
    </FormGroup>
    <FormGroup check>
      <Input name="radio2" type="radio"/>
        {''}
      <Label check>
        Lufthansa Only
      </Label>
    </FormGroup>
    </FormGroup>

  <FormGroup>
    <h5>Travel Classes</h5>
    <select>
      <option>Economy</option>
      <option>Premium Economy</option>
      <option>Business</option>
      <option>First</option>
    </select>
  </FormGroup>
  
  
</Form>
</Container>


  );
}
export default Hydform;
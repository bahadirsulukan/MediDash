import { useNavigate } from "react-router-dom";
import {useState} from "react";
import patientStore from "../data/PatientStore.js"
import PatientInputDialog from '../components/patientInputDialog';
import { observer } from "mobx-react-lite";


const AddPatientDialog = observer(() => {
    const navigate = useNavigate();
    const [firstname, setFirstname] = useState(null);
    const [lastname, setLastname] = useState(null);
    const [insurance, setInsurance] = useState(null);
    const [birthdate, setBirthdate] = useState(null);
    const [illnessAndDescription, setIllnessAndDescription] = useState([{illness: null, description: null}]);

    const isInvalid = (i) => i === null || String(i).trim().length == 0

    const submit = (e) => {
        e.preventDefault();
        if (firstname && lastname && birthdate && insurance) {
            const filtered = illnessAndDescription.filter((v) => isInvalid(v.illness) == false) 
            patientStore.addPatient({
                id: Math.floor(Math.random() * 10000),
                vorname: firstname.trim(),
                nachname: lastname.trim(),
                geburtsdatum: birthdate,
                versicherungsNummer: insurance.trim(),
                krankheiten: filtered.map((v) => v.illness.trim()),
                krankheitBeschreibungen: filtered.map((v) => {
                    return isInvalid(v.description) ? "" : v.description.trim()
                })
            });
        };
        navigate(-1)
    };

    return (
        <PatientInputDialog
            open={true}
            onClose={() => navigate(-1)}
            onSubmit={submit}
            title="Patient hinzufügen"
            firstname={firstname}
            setFirstname={setFirstname}
            lastname={lastname}
            setLastname={setLastname}
            insurance={insurance}
            setInsurance={setInsurance}
            birthdate={birthdate}
            setBirthdate={setBirthdate}
            illnessAndDescription={illnessAndDescription}
            setIllnessAndDescription={setIllnessAndDescription}
        />
    )
})

export default AddPatientDialog;

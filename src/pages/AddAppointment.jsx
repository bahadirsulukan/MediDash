const AddAppointment = () => {
    return (
        <div className="page-container">
            <h1>Termin hinzufügen</h1>
            <form>
                <div>
                    <label>Patientenname:</label>
                    <input type="text" placeholder="Name des Patienten" />
                </div>
                <div>
                    <label>Datum:</label>
                    <input type="date" />
                </div>
                <div>
                    <label>Uhrzeit:</label>
                    <input type="time" />
                </div>
                <div>
                    <label>Beschreibung:</label>
                    <textarea placeholder="Beschreibung des Termins"></textarea>
                </div>
                <button type="submit">Termin speichern</button>
            </form>
        </div>
    );
};

export default AddAppointment;
export default function ResetForm({ resetCv }) {
  function onSubmit(e) {
    e.preventDefault();
    resetCv();
  }
  return (
    <form onSubmit={onSubmit} className="informationFormContainer">
      <div className="labelForm">Reset the CV to the example?</div>
      <div>Everything you have written will be deleted.</div>
      <button type="submit" className="formButton resetButton-ResetForm">
        Reset
      </button>
    </form>
  );
}

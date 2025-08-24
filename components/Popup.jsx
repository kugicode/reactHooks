function Popup({title}){
    console.log(title)

    function ConfirmButton(){
        console.log("Confirm button clicked!");
    }

    function cancelButton(){
        console.log("cancel button clicked!");
    }

    return (
        <>
        <div className="popup">
        <span>{ title }</span>
  <div className="popup__btns">
    <button className="popup__btn" onClick={() => ConfirmButton()}>Confirm</button>
    <button className="popup__btn popup__btn--cancel" onClick={() => cancelButton()}>Cancel</button>
  </div>
</div>
<div className="backdrop"></div>
</>
    )
}

export default Popup;
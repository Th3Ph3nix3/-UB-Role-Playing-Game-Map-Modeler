function markerPopup_setRead(id, popup) {
  popup.setContent(markerPopup_getRead(id));
  const popupElement = popup.getElement();

  popupElement.querySelector('.edit-btn').addEventListener('click', () => markerPopup_setWrite(id, popup));
  popupElement.querySelector('.move-btn').addEventListener('click', () => markerPopup_moveBtn(id));
}

function markerPopup_setWrite(id, popup) {
  popup.setContent(markerPopup_getWrite(id));
  const popupElement = popup.getElement();

  popupElement.querySelector('.add-btn').addEventListener('click', () => markerPopup_addButton(popupElement))
  popupElement.querySelector('.save-btn').addEventListener('click', () => markerPopup_saveBtn(id, popup));
  popupElement.querySelector('.discard-btn').addEventListener('click', () => markerPopup_setRead(id, popup));
  popupElement.querySelector('.delete-btn').addEventListener('click', () => markerPopup_deleteBtn(id));
}

// View

function markerPopup_getRead(id) {
  const markerData = markersData.find(m => m.id === id);
  let content = `
    <h3 class="popup-title">${markerData.title}</h3>
    <ul class="popup-list">
  `;

  for(node of markerData.descList) {
    content += `
      <li>` + node + `</li>
    `;
  }

  return content + `
    </ul>
    <div id="popup-readBtn">
      <button class="popup-btn edit-btn">Edit</button>
      <button class="popup-btn move-btn">Move</button>
    </div>
  `;
}

function markerPopup_getWrite(id) {
  const markerData = markersData.find(m => m.id === id);
  let content = `
    <textarea class="popup-title">${markerData.title}</textarea>
    <ul class="popup-list">
  `;

  for(node of markerData.descList) {
    content += `
      <textarea>` + node + `</textarea>
    `;
  }

  return content + `
    </ul>
    <button class="popup-btn add-btn">Add</button>
    <div id="popup-writeBtn">
      <button class="popup-btn save-btn">Save</button>
      <button class="popup-btn discard-btn">Discard</button>
      <button class="popup-btn delete-btn">Delete</button>
    </div>  
  `;
}

// Logic

function markerPopup_moveBtn(id) {
  const markerData = markersData.find(m => m.id === id);
  markerData.marker.setOpacity(0);
  markerData.marker.closePopup();

  map.getContainer().style.cursor = 'crosshair';

  map.once('click', (e) => {
    markerData.marker.setLatLng(e.latlng);
    markerData.marker.setOpacity(100);
    markerData.marker.openPopup();
    
    map.getContainer().style.cursor = '';
  });
}

function markerPopup_addButton(popupElement) {
  popupElement.querySelector('.popup-list').innerHTML += `<textarea placeholder="Something new here..."></textarea>`;
}

function markerPopup_saveBtn(id, popup) {
  const markerData = markersData.find(m => m.id === id);
  const popupElement = popup.getElement();

  markerData.title = popupElement.querySelector('.popup-title').value;
  markerData.descList = [];

  for(node of popupElement.querySelector('.popup-list').querySelectorAll('textarea')) {
    if(node.value !== "") markerData.descList.push(node.value);
  }
  
  markerPopup_setRead(id, popup);
}

function markerPopup_deleteBtn(id) {
  const markerIndex = markersData.findIndex(m => m.id === id);

  markersData[markerIndex].marker.remove();
  markersData.splice(markerIndex, 1);
}
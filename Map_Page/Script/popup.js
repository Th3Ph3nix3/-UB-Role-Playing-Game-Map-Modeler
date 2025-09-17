function getPopupContent(mIndex) {
  return `
    <div id="popup-content">` + 
    readPopupContent(mIndex, markersData[mIndex].title, markersData[mIndex].desc) +
    `</div>`;
}

function readPopupContent(mIndex, title, desc) {
  return `
    <h3 class="popup-title">${title}</h3>
    <p class="popup-desc" placeholder="C'est vide ici...">${desc}</p>
    <button onclick="editBtn_Popup(${mIndex})">Edit</button>
    <button onclick="moveBtn_Popup(${mIndex})">Move</button>
  `;
}

function writePopupContent(mIndex, title, desc) {
  return `
    <input class="popup-title" value="${title}" />
    <textarea class="popup-desc">${desc}</textarea>
    <button onclick="saveBtn_Popup(${mIndex})">Save</button>
    <button onclick="discardBtn_Popup(${mIndex})">Discard</button>
    <button onclick="deleteBtn_Popup(${mIndex})">Delete</button>
  `;
}

function editBtn_Popup(mIndex) {
  const popupContent = document.getElementById('popup-content');
  const popupTitle = popupContent.querySelector('.popup-title');
  const popupDesc = popupContent.querySelector('.popup-desc');

  popupContent.innerHTML = writePopupContent(mIndex, popupTitle.textContent, popupDesc.textContent);
}

function moveBtn_Popup(mIndex) {
  const marker = markersData[mIndex].marker;
  marker.setOpacity(0);
  marker.closePopup();

  map.getContainer().style.cursor = 'crosshair';

  map.once('click', (e) => {
    marker.setLatLng(e.latlng);
    marker.setOpacity(100);
    marker.openPopup();
    
    map.getContainer().style.cursor = ''; // Restaure le curseur
  });
}

function saveBtn_Popup(mIndex) {
  const popupContent = document.getElementById('popup-content');
  const newTitle = popupContent.querySelector('.popup-title');
  const newDesc = popupContent.querySelector('.popup-desc');
  
  markersData[mIndex].title = newTitle.value;
  markersData[mIndex].desc = newDesc.value;
  
  popupContent.innerHTML = readPopupContent(mIndex, markersData[mIndex].title, markersData[mIndex].desc);
}

function discardBtn_Popup(mIndex) {
  markersData[mIndex].marker.openPopup();
}

function deleteBtn_Popup(mIndex) {
  markersData[mIndex].marker.remove();
  markersData.splice(mIndex);
}
function markerPopup_setRead(id, popup) {
  popup.setContent(markerPopup_getRead(id));
  const popupElement = popup.getElement();

  popupElement.querySelector('.edit-btn').addEventListener('click', () => markerPopup_setWrite(id, popup));
  popupElement.querySelector('.move-btn').addEventListener('click', () => markerPopup_moveBtn(id));
}

function markerPopup_setWrite(id, popup) {
  popup.setContent(markerPopup_getWrite(id));
  const popupElement = popup.getElement();

  popupElement.querySelector('.popup-list').addEventListener('click', (e) => {
    if(e.target.closest('.min-btn')) {
      markerPopup_minButton(e, id, popupElement);
    }
  });

  popupElement.querySelector('.add-btn').addEventListener('click', () => markerPopup_addButton(popupElement));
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
    <div id="popup-btn">
      <button class="popup-btn edit-btn">Edit</button>
      <button class="popup-btn move-btn">Move</button>
    </div>
  `;
}

function markerPopup_getWrite(id) {
  const markerData = markersData.find(m => m.id === id);
  let content = `
    <textarea class="popup-title" placeholder="My name is what !?">${markerData.title}</textarea>
    <div class="popup-list">
  `;

  for(node of markerData.descList) {
    content += `
      <div>
        <button class="popup-btn min-btn">
          <svg class="icon popup-btn-icon  min-icon" viewBox="0 0 1500 1500">
            <rect x="621.37" y="177.05" width="257.27" height="1145.9" rx="114.13" ry="114.13" transform="translate(1500 0) rotate(90)"/>
          </svg>
        </button>
        <textarea placeholder="Something new here...">` + node + `</textarea>
      </div>
    `;
  }

  return content + `
    </div>
    <div id="popup-btn">
      <button class="popup-btn add-btn">
        <svg class="icon popup-btn-icon add-icon" viewBox="0 0 1500 1500">
          <path d="M1208.82,616.48h-330.19v-330.19c0-63.03-51.1-114.13-114.13-114.13h-29c-63.03,0-114.13,51.1-114.13,114.13v330.19h-330.19c-63.03,0-114.13,51.1-114.13,114.13v29c0,63.03,51.1,114.13,114.13,114.13h330.19v330.19c0,63.03,51.1,114.13,114.13,114.13h29c63.03,0,114.13-51.1,114.13-114.13v-330.19h330.19c63.03,0,114.13-51.1,114.13-114.13v-29c0-63.03-51.1-114.13-114.13-114.13Z"/>
        </svg>
      </button>
      <button class="popup-btn save-btn">
        <svg class="icon popup-btn-icon save-icon" viewBox="0 0 1500 1500">
          <path d="M916.42,204.45H361.08c-62.72,0-113.57,50.85-113.57,113.57v904.03c0,62.72,50.85,113.57,113.57,113.57h777.84c62.72,0,113.57-50.85,113.57-113.57v-666.11c0-45.93-17.1-90.22-47.96-124.24l-151.19-166.61c-35.04-38.62-84.76-60.64-136.91-60.64ZM486.87,496.13c0-42.43,34.39-76.82,76.82-76.82h196.94c42.43,0,76.82,34.39,76.82,76.82v88.47c0,42.43-34.39,76.82-76.82,76.82h-196.94c-42.43,0-76.82-34.39-76.82-76.82v-88.47ZM1031.78,1050.25c0,62.6-50.75,113.35-113.35,113.35h-336.86c-62.6,0-113.35-50.75-113.35-113.35l-2.1-138.49c0-62.6,50.75-113.35,113.35-113.35h336.86c62.6,0,113.35,50.75,113.35,113.35l2.1,138.49Z"/>
        </svg>
      </button>
      <button class="popup-btn discard-btn">
        <svg class="icon popup-btn-icon discard-icon" viewBox="0 0 1500 1500">
          <path d="M1355.65,668.7c-19.71-51.72-48.81-97.9-86.5-137.24-40.1-41.86-88.46-74.42-143.74-96.76-56.79-22.95-119.88-34.58-187.53-34.58h-322.9v-111.81c0-29.29-31.82-47.5-57.07-32.65l-422.97,248.65c-24.91,14.64-24.91,50.66,0,65.31l422.97,248.65c25.25,14.84,57.07-3.36,57.07-32.65v-131.09h322.9c141.17,0,191.47,86.81,191.47,168.05s-50.15,172.65-191.47,172.65H418.82c-56.52,0-102.5,45.98-102.5,102.5v49.4c0,56.52,45.98,102.5,102.5,102.5h519.06c67.45,0,130.53-11.93,187.5-35.45,55.09-22.75,103.36-55.78,143.47-98.16,37.62-39.75,66.72-86.27,86.51-138.25,18.84-49.5,28.39-101.71,28.39-155.18s-9.46-104.94-28.11-153.87Z"/>
        </svg>
      </button>
      <button class="popup-btn delete-btn">
        <svg class="icon popup-btn-icon delete-icon" viewBox="0 0 1500 1500">
          <path d="M1221.03,323.27l-.61,178.03c0,28.57-17.8,51.78-39.91,52.31-.26,0-40.49,0-40.75,0l-111.18,710.35c-7.5,41.28-47.89,71.65-95.29,71.65h-351.27c-46.83,0-86.9-29.66-95.03-70.34l-109.26-711.66c-.36,0-58.06,0-58.42-.02-21.97-.73-39.61-23.86-39.61-52.3l.61-178.03c0-28.9,18.21-52.32,40.68-52.32h139.49c7.42-57.53,45.6-116.35,92.44-116.35h394.16c46.84,0,86.36,58.82,93.78,116.35h139.49c22.47,0,40.68,23.42,40.68,52.32Z"/>        </svg>
      </button>
    </div>  
  `;
}

// Logic
// Read
function markerPopup_moveBtn(id) {
  const markerData = markersData.find(m => m.id === id);
  markerData.marker.setOpacity(0);
  markerData.marker.closePopup();

  map.getContainer().style.cursor = 'crosshair';

  map.once('click', (e) => {
    markerData.marker.setLatLng(e.latlng);
    markerData.marker.setOpacity(1);
    markerData.marker.openPopup();
    
    map.getContainer().style.cursor = '';
  });
}

// Write
function markerPopup_addButton(popupElement) {
  popupElement.querySelector('.popup-list').innerHTML += `
    <div style="display: flex; flex-direction: row; gap: 2px;">
      <button class="popup-btn min-btn">
        <svg class="icon popup-btn-icon  min-icon" viewBox="0 0 1500 1500">
          <rect x="621.37" y="177.05" width="257.27" height="1145.9" rx="114.13" ry="114.13" transform="translate(1500 0) rotate(90)"/>
        </svg>
      </button>
      <textarea placeholder="Something new here..." style="overflow: auto;"></textarea>
    </div>
  `;
}

function markerPopup_minButton(e, id, popupElement) {
  const list = popupElement.querySelector('.popup-list');
  const line = e.target.closest('div');
  
  const index = Array.from(list.children).indexOf(line);
  line.remove();

  const markerData = markersData.find(m => m.id === id);
  markerData.descList.splice(index, 1);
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
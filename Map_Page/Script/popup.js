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
    <textarea class="popup-title">${markerData.title}</textarea>
    <div class="popup-list">
  `;

  for(node of markerData.descList) {
    content += `
      <div style="display: flex; flex-direction: row; gap: 2px;">
        <textarea placeholder="Something new here...">` + node + `</textarea>
        <button class="popup-btn min-btn">
          <svg class="icon popup-btn-icon  min-icon" viewBox="0 0 1500 1500">
            <rect x="621.37" y="177.05" width="257.27" height="1145.9" rx="114.13" ry="114.13" transform="translate(1500 0) rotate(90)"/>
          </svg>
        </button>
      </div>
    `;
  }

  return content + `
    </div>
    <button class="popup-btn add-btn">
      <svg class="icon popup-btn-icon add-icon" viewBox="0 0 1500 1500">
        <path d="M1208.82,616.48h-330.19v-330.19c0-63.03-51.1-114.13-114.13-114.13h-29c-63.03,0-114.13,51.1-114.13,114.13v330.19h-330.19c-63.03,0-114.13,51.1-114.13,114.13v29c0,63.03,51.1,114.13,114.13,114.13h330.19v330.19c0,63.03,51.1,114.13,114.13,114.13h29c63.03,0,114.13-51.1,114.13-114.13v-330.19h330.19c63.03,0,114.13-51.1,114.13-114.13v-29c0-63.03-51.1-114.13-114.13-114.13Z"/>
      </svg>
    </button>
    <div id="popup-btn">
      <button class="popup-btn save-btn">
        <svg class="icon popup-btn-icon save-icon" viewBox="0 0 1500 1500">
          <path d="M998.31,204.45H361.08c-62.72,0-113.57,50.85-113.57,113.57v904.03c0,62.72,50.85,113.57,113.57,113.57h777.84c62.72,0,113.57-50.85,113.57-113.57V484.56l-254.18-280.11ZM466.12,446.63c0-42.43,34.39-76.82,76.82-76.82h167.6c42.43,0,76.82,34.39,76.82,76.82v88.47c0,42.43-34.39,76.82-76.82,76.82h-167.6c-42.43,0-76.82-34.39-76.82-76.82v-88.47ZM1031.78,1050.25c0,62.6-50.75,113.35-113.35,113.35h-336.86c-62.6,0-113.35-50.75-113.35-113.35l-2.1-138.49c0-62.6,50.75-113.35,113.35-113.35h336.86c62.6,0,113.35,50.75,113.35,113.35l2.1,138.49Z"/>
        </svg>
      </button>
      <button class="popup-btn discard-btn">
        <svg class="icon popup-btn-icon discard-icon" viewBox="0 0 1500 1500">
          <path d="M1110.79,141.18H389.21c-136.98,0-248.03,111.05-248.03,248.03v721.58c0,136.98,111.05,248.03,248.03,248.03h721.58c136.98,0,248.03-111.05,248.03-248.03V389.21c0-136.98-111.05-248.03-248.03-248.03ZM1109.47,948.06c44.57,44.57,44.57,116.84,0,161.41h0c-44.57,44.57-116.84,44.57-161.41,0l-198.06-198.06-198.06,198.06c-44.57,44.57-116.84,44.57-161.41,0h0c-44.57-44.57-44.57-116.84,0-161.41l198.06-198.06-198.06-198.06c-44.57-44.57-44.57-116.84,0-161.41h0c44.57-44.57,116.84-44.57,161.41,0l198.06,198.06,198.06-198.06c44.57-44.57,116.84-44.57,161.41,0h0c44.57,44.57,44.57,116.84,0,161.41l-198.06,198.06,198.06,198.06Z"/>
        </svg>
      </button>
      <button class="popup-btn delete-btn">
        <svg class="icon popup-btn-icon delete-icon" viewBox="0 0 1500 1500">
          <path d="M1221.03,323.27l-.61,47.27c0,28.57-17.8,51.78-39.91,52.31-.26,0-40.49,0-40.75,0l-111.18,841.11c-7.5,41.28-47.89,71.65-95.29,71.65h-351.27c-46.83,0-86.9-29.66-95.03-70.34l-109.26-842.42c-.36,0-58.06,0-58.42-.02-21.97-.73-39.61-23.86-39.61-52.3l.61-47.27c0-28.9,18.21-52.32,40.68-52.32h139.49c7.42-57.53,45.6-116.35,92.44-116.35h394.16c46.84,0,86.36,58.82,93.78,116.35h139.49c22.47,0,40.68,23.42,40.68,52.32Z"/>
        </svg>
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
      <textarea placeholder="Something new here..."></textarea>
      <button class="popup-btn min-btn">
        <svg class="icon popup-btn-icon  min-icon" viewBox="0 0 1500 1500">
          <rect x="621.37" y="177.05" width="257.27" height="1145.9" rx="114.13" ry="114.13" transform="translate(1500 0) rotate(90)"/>
        </svg>
      </button>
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
import { Marker } from "./marker.js";

export class PopupMarker extends Marker {
  #title = '';
  #descList = [];
  #isRead = true;

  #popupRead;
  #popupWrite;

  constructor(map, lat, lng) {
    super(map, lat, lng);

    this.marker.bindPopup('', { 
      keepInView: true,
      closeOnClick: false,
      closeButton: false 
    });

    this.marker.on('popupopen', () => {
      this.#setPopup();
      this.#switch();
    });

    this.marker.on('popupclose', () => {
      this.#isRead = false;
    })

    this.marker.openPopup();
  }

  setTitle(title) {
    this.#title = title;
    this.#popupRead.querySelector('.popup-title').textContent = title;
  }

  setDescList(descList) {
    this.#descList = descList;
    this.#popupRead.querySelector('.popup-list').innerHTML = `
      ${descList.map(node => `<li>${node}</li>`)}
    `;
  }

  #setPopup() {
    this.marker.setPopupContent(this.#getReadPopup() + this.#getWritePopup());

    [this.#popupRead, this.#popupWrite] = [...this.marker.getPopup().getElement().querySelectorAll('.popup-content-wrapper')];

    this.#setReadEventListener();
    this.#setWriteEventListener();
  }

  #getReadPopup() {
    const content = `
      <div class="popup-content-wrapper popup-read">
        <span class="popup-title">${this.#title}</span>
        <ul class="popup-list">
          ${this.#descList.map(node => `<li>${node}</li>`).join('')}
        </ul>
        <div class="popup-btn-wrapper">
          <button class="popup-btn edit-btn">
            <svg class="icon popup-btn-icon edit-icon" viewBox="0 0 1500 1500">
              <path d="M1293.3,258.97l-52.27-52.27c-46.22-46.22-121.15-46.22-167.37,0L393.83,886.53c-46.22,46.22-46.22,121.15,0,167.37l52.27,52.27c46.22,46.22,121.15,46.22,167.37,0l679.83-679.83c46.22-46.22,46.22-121.15,0-167.37Z"/>
              <path d="M281.92,998.16c-18.68-18.68-79.99,22.1-83.14,48.95l-29.14,249.06c-2.34,20.04,14.14,36.53,34.18,34.18l249.06-29.14c26.86-3.14,67.64-64.46,48.95-83.14-53.16,53.16-273.08-166.76-219.92-219.92Z"/>
            </svg>
          </button>
          <button class="popup-btn move-btn">
            <svg class="icon popup-btn-icon move-icon" viewBox="0 0 1500 1500">  
              <path class="cls-1" d="M1357.67,716.67l-290.05-179.79c-18-11.16-39.56,4.34-39.56,28.44v75.22h-173.48v-173.48h75.22c24.1,0,39.6-21.56,28.44-39.56l-179.79-290.05c-12-19.36-44.88-19.36-56.88,0l-179.79,290.05c-11.16,18,4.34,39.56,28.44,39.56h75.22v173.48h-173.48v-75.22c0-24.1-21.56-39.6-39.56-28.44l-290.05,179.79c-19.36,12-19.36,44.88,0,56.88l290.05,179.79c18,11.16,39.56-4.34,39.56-28.44v-75.22h173.48v173.48h-75.22c-24.1,0-39.6,21.56-28.44,39.56l179.79,290.05c12,19.36,44.88,19.36,56.88,0l179.79-290.05c11.16-18-4.34-39.56-28.44-39.56h-75.22v-173.48h173.48v75.22c0,24.1,21.56,39.6,39.56,28.44l290.05-179.79c19.36-12,19.36-44.88,0-56.88Z"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    return content;
  }

  #setReadEventListener() {
    this.#popupRead.querySelector('.popup-btn-wrapper').addEventListener('click', (e) => {
      if (e.target.closest('.edit-btn')) {
        this.#switch();
      } else if (e.target.closest('.move-btn')) {
        this.move();
      }
    });
  }

  async move() {
    this.marker.closePopup();
    await super.move();
    this.marker.openPopup();
  }

  #getWritePopup() {
    const content = `
      <div class="popup-content-wrapper popup-write">
        <textarea class="popup-title" placeholder="My name is what !?">${this.#title}</textarea>
        <div class="popup-list">
          ${this.#descList.map(node => this.#newEditNode(node)).join('')}
        </div>
        <div class="popup-btn-wrapper">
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
              <path d="M1085.1,691.53H432.2c-28.31,0-49.67,25.71-44.49,53.54l99.28,532.61c8.13,33.51,48.2,57.94,95.03,57.94h351.27c47.4,0,87.79-25.01,95.29-59.01l100.98-531.38c5.3-27.88-16.08-53.7-44.46-53.7Z"/>
              <path d="M1180.35,320.8h-139.49c-7.42-57.53-46.94-116.35-93.78-116.35h-394.16c-46.84,0-85.02,58.82-92.44,116.35h-139.49c-22.47,0-40.68,23.42-40.68,52.32l-.61,178.03c0,28.43,17.63,51.57,39.61,52.3.35.01,58.06.02,58.42.02h762.03c.25,0,40.49-.01,40.75-.01,22.11-.53,39.91-23.74,39.91-52.31l.61-178.03c0-28.9-18.21-52.32-40.68-52.32Z"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    return content;
  }

  #setWriteEventListener() {
    this.#popupWrite.querySelector('.popup-list').addEventListener('click', (e) => {
      if (e.target.closest('.min-btn')) {
        this.#min(e);
      }
    });

    this.#popupWrite.querySelector('.popup-btn-wrapper').addEventListener('click', (e) => {
      if (e.target.closest('.add-btn')) {
        this.#add();
      } else if (e.target.closest('.save-btn')) {
        this.#save();
      } else if (e.target.closest('.discard-btn')) {
        this.#switch();
      } else if (e.target.closest('.delete-btn')) {
        this.#delete();
      }
    });
  }

  #min(e) {
    e.target.closest('div').remove();
  }

  #add() {
    this.#popupWrite.querySelector('.popup-list').innerHTML += this.#newEditNode();
  }

  #newEditNode(node = '') {
    const newNode = `
      <div style="display: flex; flex-direction: row; gap: 2px;">
        <button class="popup-btn min-btn">
          <svg class="icon popup-btn-icon  min-icon" viewBox="0 0 1500 1500">
            <rect x="621.37" y="177.05" width="257.27" height="1145.9" rx="114.13" ry="114.13" transform="translate(1500 0) rotate(90)"/>
          </svg>
        </button>
        <textarea class="popup-node" placeholder="Something new here..." style="overflow: auto;">${node}</textarea>
      </div>
    `;

    return newNode;
  }

  #save() {
    const title = this.#popupWrite.querySelector('.popup-title').value;
    this.setTitle(title);

    const edits = this.#popupWrite.querySelectorAll('.popup-node');
    this.setDescList([...edits].map(node => node.value).filter(text => text !== ""));

    this.#switch();
  }

  #delete() {
    this.marker.closePopup();
    super.delete();
  }

  #switch() {
    this.#isRead = !this.#isRead;

    if (this.#isRead) {
      this.#popupRead.style.display = 'block';
      this.#popupWrite.style.display = 'none';
    } else {
      this.#popupRead.style.display = 'none';
      this.#popupWrite.style.display = 'block';
    }
  }
}



function markerPopup_minButton(e, id, popupElement) {
  const list = popupElement.querySelector('.popup-list');
  const line = e.target.closest('div');
  
  const index = Array.from(list.children).indexOf(line);
  line.remove();

  const markerData = markersData.find(m => m.id === id);
  markerData.descList.splice(index, 1);
}
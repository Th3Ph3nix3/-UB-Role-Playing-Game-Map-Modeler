function popupComponent(id) {
    const markerData = markersData.find(m => m.id === id);
    return {
        editMode: false,
        title: markerData.title,
        desc: markerData.desc,

        focusInput() {
        this.$nextTick(() => {
            this.$refs.titleInput && this.$refs.titleInput.focus();
        });
        },

        save() {
        this.editMode = false;
        // Mettre à jour les données globales
        markerData.title = this.title;
        markerData.desc = this.desc;
        },

        move() {
        map.getContainer().style.cursor = 'crosshair';

        function onMapClick(e) {
            markerData.marker.setLatLng(e.latlng);
            markerData.lat = e.latlng.lat;
            markerData.lng = e.latlng.lng;
            map.off('click', onMapClick);
            map.getContainer().style.cursor = ''; // Restaure le curseur
        }
        map.on('click', onMapClick);
        },

        remove() {
        markerData.marker.remove();
        markerData.marker.closePopup();
        const indexToRemove = markersData.findIndex(m => m.id === id);
        if (indexToRemove !== -1) {
            markersData.splice(indexToRemove, 1);
        }
        console.log(markersData);
        },
    };
}

function createPopupContent(id) {
  return `
    <div x-data="popupComponent(${id})" style="width: 250px;">
      <template x-if="!editMode">
        <div>
        <h3 x-text="title"></h3>
        <p x-text="desc"></p>
        <button x-on:click.stop="editMode = true; focusInput()">Éditer</button>
        </div>
      </template>

      <template x-if="editMode">
        <div>
        <input x-ref="titleInput" x-model="title" type="text" />
        <br />
        <textarea x-model="desc"></textarea>
        <br />
        <button x-on:click.stop="save()">Sauver</button>
        <button x-on:click.stop="editMode = false">Annuler</button>
        <button x-on:click.stop="move()">Déplacer</button>
        <button x-on:click.stop="remove()">Supprimer</button>
        </div>
      </template>
    </div>
    `;
}
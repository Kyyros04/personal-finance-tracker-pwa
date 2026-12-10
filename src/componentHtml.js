// HTML FOR SERVER (SSR)
const html_=
`<!DOCTYPE html><html lang="en"><head><title>SawProject-EB</title><meta name="viewport" content="width=device-width, initial-scale=1" name="theme-color"></meta>
<script type="importmap">{"imports": {"vue": "https://unpkg.com/vue@3/dist/vue.esm-browser.js", "firebase/auth": "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js", "firebase/app":"https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js", "firebase/firestore":"https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js" ,"uuid": "https://jspm.dev/uuid", "chart.js/auto": "https://esm.run/chart.js"}}</script>
<script type="module" src="/src/client.js"></script>
 <script>
        // Iniettiamo le variabili nel browser prima che parta Vue
        window.process = {
          env: {
            FIREBASE_API_KEY: "${process.env.FIREBASE_API_KEY}",
            FIREBASE_AUTH_DOMAIN: "${process.env.FIREBASE_AUTH_DOMAIN}",
            FIREBASE_PROJECT_ID: "${process.env.FIREBASE_PROJECT_ID}",
            FIREBASE_STORAGE_BUCKET: "${process.env.FIREBASE_STORAGE_BUCKET}"
          }
        };
      </script>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">     
<link rel="stylesheet" href="./src/mycss.css">
<link rel="manifest" type="application/manifest+json" a href="PWA.webmanifest">
<link rel="icon" type="image/x-icon" href="/src/icons/favicon.ico" />
<meta name="description" content="Use this free PWA to manage your expenses">
</head><body>
<div class="container-page">
<div class="container-main"><div id="app-menu">`;
const html1=`</div><div id="app-notes">`;
const html2=`</div><div id="app-auth">`;
const html3=`</div><div id="app-expenses">`;
const _html=`</div></div></div><div class="footer"><p>Developed by Edoardo Barigliano</p><div>Icon made by UIcons from <a href="www.flaticon.com"> www.flaticon.com</a></div></div></body></html>`;

//HTML FOR TEMPLATE: app components
const componentNotes_Html=`
<div :style="{ display: displayAppNotes.display }">
  <!-- The Modal -->
  <div :style="{ display: state.display }" class="modal">
    <!-- Modal content -->
    <div class="modal-content">
      <span class="close"  @click="Close">&times;</span>
      <p>Add your Note!</p>
      <input v-model="itemData_Nota.value.title" maxlength="40" placeholder="Note title">
      <div  @click="Confirm"><button>add note</button></div>
      <p class="warning">{{ warning }}</p>
    </div>
  </div>
  <div class="areaNote">
    <div class="grid-listanote">
      <button @click="Open"><img src="/src/img/piu.png" alt="add"></button>
      <button @click="deleteNotes"><img src="/src/img/delete.png" alt="del"></button>
      <div class="listaNote">
        <li v-for="item in arrayOrdered">
          <div @click="Show(item.title)"> {{ item.title }} - {{ item.lastaccess }}</div>
          <input type="checkbox" v-model="item.checked" v-bind:id="'listanote'+item.title" @click="selectNote(item.title,!item.checked)">
            <label v-bind:for="'listanote'+item.title"></label>
          <!-- <div @click="selectNotes(item.title)">select</div>
          <div @click="deselectNotes(item.title)">deselect</div> -->
        </li>
      </div>
    </div>
    <div class="contenutoNote">
      <textarea class="titleNoteCon" v-model="itemData_Nota.value.title" maxlength="40" :disabled="isDisabled" placeholder="Title" @blur="updateNote"></textarea>
      <br>
      <textarea class="textNoteCon" v-model="itemData_Nota.value.text" :disabled="isDisabled" placeholder="Text" @blur="updateNote"></textarea>
    </div>
  </div>
</div>
`;

const componentMenu_Html=`
<!-- Top navigation-->
<div class="navbar">  
  <div class="nav-homeEitems">  
    <div class="nav-home">
      <div class="navbar-item" @click="Open0"> <img src="/src/img/home.png" alt="Home"/> </div>
    </div>
    <div class="nav-items">
      <div class="dropdown">
        <div class="navbar-item" :style="{ display: userName.display }"><p class="nav-bar-userName">{{userName.value}}</p></div>
        <div class="dropdown-content">
          <ul :style="{ display: displayButtonSign.SignOut }" class="list-group">
            <li><div style="display: fixed" class="navitem-btn"  @click="SaveWork">SaveWork</div></li>
            <li><div style="display: fixed" class="navitem-btn"  @click="SignOut">Log Out</div></li>
          </ul>
        </div>
      </div>  
      <div class="dropdown"> 
        <div style="display: fixed" class="navbar-item"><p>Login</p></div>
        <div class="dropdown-content">
          <ul class="list-group" :style="{ display: displayButtonSign.SignIn }">
            <li><div style="display: fixed" class="navitem-btn"  @click="Open2(false)">Sign Up</div></li>
            <li><div style="display: fixed" class="navitem-btn"  @click="Open2(true)">Sign In</div></li>
          </ul>
        </div>
      </div>
      <div class="dropdown"> 
        <div class="navbar-item"><p>Your Apps</p></div>
        <div class="dropdown-content">
          <ul class="list-group">
            <li><div style="display: fixed" class="navitem-btn"  @click="Open1">Notes</div></li>
            <li><div style="display: fixed" class="navitem-btn"  @click="Open3">Expense Management</div></li>
          </ul>
        </div>
      </div>
    </div>
  </div>    
</div>
<!-- Page content-->
    <h1 class="titlepage">{{titlePage.value}}</h1>
    <div class="Home-Page" :style="{ display: titlePage.homeB }">
      <h2>Hello everybody,</h2>
      <p>thank you for visiting us. This is a experimental Pwa (progressive web app), you can register and try it freely. 
      If you think this app is interesting, i would be very glad in the case you will leave a review. 
      Thanks again, best regards.</p>
    </div>
`

const componentAuthentication_Html=`
<div class="container-auth" :style="{ display: displayAppAuth.display }"> 
      <div class="area-auth" :style="{ display: displayButtonSign.SignIn }">  
        <label class="label-username">Username</label>
        <input class="input-username" maxlength="320" v-model="itemData_Auth.Username"><br><br>
        <label class="label-password">Password</label> 
        <input class="input-password" type="password" maxlength="15" v-model="itemData_Auth.Password"><br><br>
        <label class="label-password" :style="{ display: displayButtonSign.cmdSignUp }">Confirm password</label> 
        <input class="input-password" type="password" maxlength="15" v-model="itemData_Auth.cPassword" :style="{ display: displayButtonSign.cmdSignUp }"><br><br>
        <div class="btn-sign" :style="{ display: displayButtonSign.cmdSignUp }" @click="SignUp">Sign up</div>
        <div class="btn-sign" :style="{ display: displayButtonSign.cmdSignIn }" @click="SignIn">Sign in</div>
        <div class="btn-sign" :style="{ display: displayButtonSign.cmdSignIn }" @click="SignInGoogle">Sign in with Google</div>
      </div>
      <div class="auth-log" v-show="warningSign !== ''"> <p class="warning"> {{ warningSign }} </p> </div>
  <!-- <button @click="GumpSign('y','y')">Sign Up</button>
        <button @click="GumpSign('n','y')">Sign In</button> -->
</div>
`;

const subComponentCategory_Html=`
<!-- ==================== MODAL ADD ==================== -->
<div :style="{ display: modalCategState.add }" class="modal">
    <div class="modal-content">
        <span class="close" @click="CloseCategGump(0)">&times;</span>
        
        <h2 class="modal-title-header">Nuova Categoria</h2>
        
        <!-- Campo Input Nome -->
        <div class="form-group-vertical">
            <input class="input-nCateg" maxlength="30" v-model="itemData.value.nCateg" placeholder="Nome Categoria">
        </div>
        
        <!-- Blocco Selettori Affiancati (Icona e Colore) -->
        <div class="form-row-pickers">
            <div class="picker-box">
                <span class="picker-label">Icona</span>
                <div class="picker-preview" @click="OpenCategGump('iconPicker')">
                    <img class="img-icon" v-if="itemData.value.nIcon!=''" :src="LoadImg(itemData.value.nIcon)" alt="icon"/>
                    <span v-else class="picker-placeholder">+</span>
                </div>
            </div>
            
            <div class="picker-box">
                <span class="picker-label">Colore</span>
                <div id="color-picker-trigger" class="picker-preview" @click="OpenCategGump('genericColorPicker')":style="{ background: itemData.value.color != '' ? itemData.value.color : '#374151' }">
                    <span v-if="itemData.value.color===''" class="picker-placeholder">+</span>
                </div>
            </div>
        </div>
        
        <div class="btn-modal" @click="AddCateg">Conferma Categoria</div>
        <p class="warning">{{ warning }}</p>
    </div>
</div>

<!-- ==================== MODAL MOD ==================== -->
<div :style="{ display: modalCategState.mod }" class="modal">
    <div class="modal-content">
        <span class="close" @click="CloseCategGump(0)">&times;</span>
        
        <h2 class="modal-title-header">Modifica Categoria</h2>
        
        <!-- Campo Input Nome Modificato -->
        <div class="form-group-vertical">
            <input class="input-nCateg" maxlength="30" v-model="itemData.value.rename" placeholder="Rinomina Categoria">
        </div>
        
        <!-- Blocco Selettori Affiancati (Icona e Colore) -->
        <div class="form-row-pickers">
            <div class="picker-box">
                <span class="picker-label">Icona</span>
                <div class="picker-preview" @click="OpenCategGump('iconPicker')">
                    <img class="img-icon" v-if="itemData.value.nIcon!=''" :src="LoadImg(itemData.value.nIcon)" alt="icon"/>
                    <span v-else class="picker-placeholder">+</span>
                </div>
            </div>
            
            <div class="picker-box">
                <span class="picker-label">Colore</span>
                <div id="color-picker-trigger" class="picker-preview" @click="OpenCategGump('genericColorPicker')":style="{ background: itemData.value.color != '' ? itemData.value.color : '#374151' }">
                    <span v-if="itemData.value.color===''" class="picker-placeholder">+</span>
                </div>
            </div>
        </div>
        
        <div class="btn-modal" @click="ModCateg">Salva Modifiche</div>
        <p class="warning">{{ warning }}</p>
    </div>
</div>
<div :style="{ display: modalCategState.del }" class="modal">
        <!-- Modal content -->
        <div class="modal-content">
            <span class="close"  @click="CloseCategGump(0)">&times;</span>
            <div class="modal-heading">
              <h2 class="modal-nCateg">{{itemData.value.nCateg}}</h2> 
              <div class="modal-icon" :style="{ background: itemData.value.color }"><img class="img-icon" :src="LoadImg(itemData.value.nIcon)" alt=""/></div>
            </div>
            <p>sicuro di volerla rimuovere? così eliminerai anche le transazioni di questa categoria registrate finora"</p>
            <div class="btn-modal" @click="RemCateg(itemData.value.nCateg)">Confirm</div>
        </div>
</div>
<div :style="{ display: modalCategState.merge }" class="modal">
        <!-- Modal content -->
        <div class="modal-content">
            <span class="close"  @click="CloseCategGump(0)">&times;</span>
            <div class="modal-heading">
              <h2 class="modal-nCateg">{{itemData.value.nCateg}}</h2> 
              <div class="modal-icon" :style="{ background: itemData.value.color }"><img class="img-icon" :src="LoadImg(itemData.value.nIcon)" alt=""/></div>
            </div>
            <p>Inserire la categoria con cui fare il merge</p>
            <input class="input-nCateg" maxlength="30" v-model="itemData.value.rename" placeholder="Nome Categoria">
            <div class="btn-modal" @click="MergeCateg()">Confirm Categories</div>
            <p class="warning">{{ warning }}</p>
        </div>
</div>
<div :style="{ display: modalCategState.iconPicker }" class="modalPicker">
        <!-- Modal content -->
        <div class="modal-content-picker">
            <span class="close"  @click="CloseCategGump(1)">&times;</span>
            <div class="item-pick-grid">
              <div v-for="(item,index) in images">
                <div  class="item-pick" @click="PickIcon(index)"><img class="img-icon" :src="LoadImg(index)" alt=""/></div>
              </div>
            </div>
        </div>
</div>
<div :style="{ display: modalCategState.genericColorPicker }" class="modalPicker">
        <!-- Modal content -->
        <div class="modal-content-picker">
            <span class="close"  @click="CloseCategGump(1)">&times;</span>
            <div class="item-pick-grid">
              <div v-for="(item,index) in matColors">
                <div  class="color-pick" @click="OpenCategGump('colorPicker',item)"><div class="color-pick" :style="{ background: index.toString() }" /></div>
              </div>
            </div>
        </div>
</div>
<div :style="{ display: modalCategState.colorPicker }" class="modalPicker-2">
        <!-- Modal content -->
        <div class="modal-content-picker">
            <span class="close"  @click="CloseCategGump(2)">&times;</span>
            <div class="item-pick-grid">
              <div v-for="(item,index) in colors.value">
                <div  class="color-pick" @click="PickColor(index)"><div class="color-pick" :style="{ background: item }" /></div>
              </div>
            </div>
        </div>
</div>
<div class="Container-Spese" v-show="currentTab === 'categories'">
  <div class="area-categorie-wrapper">
    
    <!-- Header fisso con titolo e bottone di aggiunta rapida -->
    <div class="categories-action-header">
      <h3 class="categories-header-title">Le tue Categorie</h3>
      <button class="btn-add-category-fixed" @click="OpenCategGump('add')" title="Aggiungi Categoria">
        <span class="btn-add-icon">+</span> Nuova Categoria
      </button>
    </div>

    <!-- La griglia contiene esclusivamente le carte delle categorie reali -->
    <div class="area-categorie">
      <div v-for="item in categories.value" :key="item.nCateg" class="category-grid-item">
        <div class="category-card-container"> 
          
          <div class="categ-actions-item" :style="{ background: item.color }">
            <div class="t-categ-badge">
              <h2 class="t-categ-name">{{item.nCateg}}</h2>
            </div>
            <img class="img-icon" :src="LoadImg(item.codIcona)" alt="icon" />
          </div>
          
          <div class="category-action-buttons-inline">
            <button class="btn-categ-action add" @click="OpenAddTransitionGump(item.nCateg,item.codIcona,item.color)" title="Add">+</button>
            <button class="btn-categ-action mod" @click="OpenCategGump('mod',item.nCateg,item.codIcona,item.color)" title="Mod">📝</button>
            <button class="btn-categ-action merge" @click="OpenCategGump('merge',item.nCateg,item.codIcona,item.color)" title="Merge">🔗</button>
            <button class="btn-categ-action del" @click="OpenCategGump('del',item.nCateg,item.codIcona,item.color)" title="Del">🗑️</button>
          </div>

        </div>
      </div>

    </div>

  </div>
</div>
`;

const subComponentTransition_Html=`
<div :style="{ display: modalTransitionState.add }" class="modal">
        <!-- Modal content -->
        <div class="modal-content">
            <span class="close"  @click="CloseTransitionGump">&times;</span>
            <div class="modal-heading">
              <div class="modal-icon" :style="{ background: itemData.value.color }"><img class="img-icon" :src="LoadImg(itemData.value.nIcon)" alt="" /></div>
              <h2 class="modal-nCateg">{{itemData.value.nCateg}}</h2> 
            </div>
            <input class="input-valuetrans" v-model="itemData.value.valueTransition" placeholder="Valore">
            <input class="input-notatrans" v-model="itemData.value.noteTransition" placeholder="Nota">
            <label class="label-date">Data</label>
            <input type="date" v-model="itemData.value.dateTransition" class="input-date">
            <div class="btn-modal"  @click="AddTransition">Confirm Transition</div>
            <p class="warning">{{ warning }}</p>
        </div>
</div>
<div :style="{ display: modalTransitionState.mod }" class="modal">
        <!-- Modal content -->
        <div class="modal-content">
            <span class="close"  @click="CloseTransitionGump">&times;</span>
            <div class="modal-heading">
              <h2 class="modal-nCateg">{{itemData.value.nCateg}}</h2> 
              <div class="modal-icon" :style="{ background: itemData.value.color }"><img class="img-icon" :src="LoadImg(itemData.value.nIcon)" alt="" /></div>
            </div>
            <input class="input-nCateg" maxlength="30" v-model="itemData.value.rename" placeholder="move in category">
            <input v-model="itemData.value.valueTransition" placeholder="Valore">
            <input v-model="itemData.value.noteTransition" placeholder="Nota">
            <label class="label-date">Data</label>
            <input type="date" v-model="itemData.value.dateTransition" class="input-date">
            <div class="btn-modal"  @click="ModTransition">Confirm Transition</div>
            <p class="warning">{{ warning }}</p>
        </div>
</div>
<div :style="{ display: modalTransitionState.del }" class="modal">
        <!-- Modal content -->
        <div class="modal-content">
            <span class="close"  @click="CloseTransitionGump">&times;</span>
            <div class="modal-heading">
              <h2 class="modal-nCateg">{{itemData.value.nCateg}}</h2> 
              <div class="modal-icon" :style="{ background: itemData.value.color }"><img class="img-icon" :src="LoadImg(itemData.value.nIcon)" alt="" /></div>
            </div>
            <p>{{itemData.value.noteTransition}}</p>
            <p>{{itemData.value.valueTransition}}</p>
            <p>{{itemData.value.dateTransition}}</p>
            <p>Sei sicuro di voler eliminare questo movimento?</p>
            <div class="btn-modal"  @click="RemTransition(itemData.value.codTransition)">Confirm</div>
            <p class="warning">{{ warning }}</p>
        </div>
</div>
<div class="Container-Transitions" v-show="currentTab === 'transitions'">
  <div class="area-categorie-wrapper">
      
    <!-- Nuovo Header Fisso per le transazioni -->
    <div class="categories-action-header">
      <h3 class="categories-header-title">Le tue Transazioni</h3>
        <span class="header-subtitle-info">Registro Spese</span>
    </div>

    <!-- La lista si attiva SOLO quando le categorie sono realmente pronte in memoria -->
    <ul class="list-transitions" v-if="categories.value && Object.keys(categories.value).length > 0">
      <li v-for="item in arrayTransitions" :key="item[0]" class="transition-row" :style="{ borderLeftColor: categories.value[codContainer[item[0]]]?.color }">
        
        <!-- Contenitore di sinistra: Icona + Testi -->
        <div class="t-left-block">
          <div class="t-icon-container" :style="{ backgroundColor: categories.value[codContainer[item[0]]]?.color + '15', borderColor: categories.value[codContainer[item[0]]]?.color }">
            <img :src="LoadImg(categories.value[codContainer[item[0]]].codIcona)" 
                alt="icon" 
                class="t-icon-img" 
                v-if="categories.value[codContainer[item[0]]]?.codIcona !== undefined" 
            />
          </div>
          
          <!-- Blocco scritte: Data e Nome Categoria -->
          <div class="t-meta-block">
            <span class="t-date">{{ item[3] }}</span>
            <span class="t-category">{{ codContainer[item[0]] }}</span>
          </div>
        </div>
        
        <!-- Nota/Descrizione al centro -->
        <div class="t-desc">{{ item[1] }}</div>
        
        <!-- Valore economico (Prezzo) -->
        <div class="t-value">-{{ item[2] }} €</div>

        <!-- Pulsanti di azione rapidi in linea -->
        <div class="trans-actions-block">
          <button class="btn-inline-action mod" @click="OpenModTransitionGump(item[0], item[1], item[2], item[3])">Mod</button>
          <button class="btn-inline-action del" @click="OpenDelTransitionGump(item[0], item[1], item[2], item[3])">Del</button>
        </div>

      </li>
    </ul>

    <!-- Fallback visivo temporaneo mentre Firebase sta scaricando i dati -->
    <div v-else class="t-loading-text">
      Loading your balance ledger...
    </div>
  </div>
</div>`;

const subComponentTools_Html=`
  <div class="Container-Tools" v-show="currentTab === 'tools'">

    <div class="area-categorie-wrapper">

      <div class="categories-action-header">
        <div class="flex-header-text-combo">
          <h3 class="categories-header-title">Grafici e Analisi</h3>
          <div class="tools-data-type-inline" v-show="itemData_Tools.type!==''">
            {{itemData_Tools.type}} <span v-if="itemData_Tools.value">: {{itemData_Tools.value}}</span>
          </div>
        </div>
        
        <button class="btn-add-category-fixed" @click="OpenToolsGump">
          🔍 Filtra Data
        </button>
      </div>

      <div :style="{ display: itemData_Tools.toolsGump }" class="modal">
        <!-- Modal content -->
        <div class="modal-content">
          <span class="close" @click="CloseToolsGump">&times;</span>
          <label>Period type:</label>
          <br>
          <select class="type-date-gump" v-model="itemData_Tools.type">
            <option value="alltime" selected>Alltime</option>
            <option value="year">Year</option>
            <option value="month">Month</option>
            <option value="week">Week</option>
            <option value="day">Day</option>
          </select>
          
          <label v-show="itemData_Tools.type === 'week'">Pick any day in that week:</label>
          <label v-show="itemData_Tools.type === 'day'">Pick a day:</label>
          <label v-show="itemData_Tools.type === 'month'">Pick a month:</label>
          <label v-show="itemData_Tools.type === 'year'">Enter year (e.g. 2026):</label>

          <input type="date" v-model="itemData_Tools.value" class="input-date" :style="{ display: itemData_Tools.dBool }" />
          <input type="month" v-model="itemData_Tools.value" class="input-date" :style="{ display: itemData_Tools.mBool }" />
          <input type="number" v-model="itemData_Tools.value" class="input-date" :style="{ display: itemData_Tools.yBool }" />  
          <br>
          <div class="btn-modal" @click="ConfirmDate">Confirm</div>
          <p class="warning">{{ warning }}</p>
        </div>
      </div>

      <!-- Griglia Grafici Chart.js -->
      <div class="charts-bento-grid" v-show="itemData_Tools.tabBool === 'block'">
        
        <!-- Card 1: Andamento Temporale (Barre) -->
        <div class="chart-card">
          <div class="chart-card-header">
            <h4>Andamento Temporale</h4>
            <span class="chart-badge">{{ itemData_Tools.type || 'alltime' }}</span>
          </div>
          <div class="chart-canvas-wrapper">
            <canvas id="barChart"></canvas>
          </div>
        </div>

        <!-- Card 2: Ripartizione Categorie (Ciambella) -->
        <div class="chart-card">
          <div class="chart-card-header">
            <h4>Ripartizione Categorie</h4>
            <span class="chart-badge">Tot: {{ Math.round(objGraphView.sum) }} €</span>
          </div>
          <div class="chart-canvas-wrapper">
            <canvas id="donutChart"></canvas>
          </div>
        </div>

      </div>

    </div>
  </div>
`;


const componentSpese_Html=`
<div class="componentSpese" :style="{ display: displayAppSpese.display }"> 
<!-- Sidebar-->
<div id="navbar-side" class="navbar-side">
  <div class="sidebar-heading">Menù</div>
  <!-- Trasformato il div in un tag ul per rispettare gli standard web -->
  <ul class="list-group">
      <li @click="OpenCategory" class="navbar-side-item">Categories</li>
      <li @click="OpenTransitions" class="navbar-side-item">Transitions</li>
      <li @click="OpenAnalyticsTools" class="navbar-side-item">Analytics Tools</li>
  </ul>
</div>`+subComponentCategory_Html+subComponentTransition_Html+subComponentTools_Html+`</div>`;


export {html_ , _html, html1, html2, html3, componentMenu_Html,componentNotes_Html, componentAuthentication_Html, componentSpese_Html}



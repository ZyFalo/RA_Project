import { CSS3DObject } from '../libs/three.js-r132/examples/jsm/renderers/CSS3DRenderer.js';
import { loadGLTF, loadTextures } from '../libs/loader.js';
const THREE = window.MINDAR.IMAGE.THREE;

document.addEventListener('DOMContentLoaded', () => {
  const start = async () => {
    const mindarThree = new window.MINDAR.IMAGE.MindARThree({
      container: document.querySelector('#ar-container'),
      imageTargetSrc: '../assets/targets/card.mind',
    });
    const { renderer, cssRenderer, scene, cssScene, camera } = mindarThree;

    const light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
    scene.add(light);

    const [
      cardTexture,
      emailTexture,
      locationTexture,
      webTexture,
      profileTexture,
      leftTexture,
      rightTexture,
      portfolioItem0Texture,
      portfolioItem1Texture,
      portfolioItem2Texture,
    ] = await loadTextures([
      '../assets/targets/card.png',
      '../assets/portfolio/icons/email.png',
      '../assets/portfolio/icons/location.png',
      '../assets/portfolio/icons/web.png',
      '../assets/portfolio/icons/profile.png',
      '../assets/portfolio/icons/left.png',
      '../assets/portfolio/icons/right.png',
      '../assets/portfolio/portfolio/paintandquest-preview.png',
      '../assets/portfolio/portfolio/coffeemachine-preview.png',
      '../assets/portfolio/portfolio/peak-preview.png',
    ]);

    const planeGeometry = new THREE.PlaneGeometry(1, 0.552);
    const cardMaterial = new THREE.MeshBasicMaterial({ map: cardTexture });
    const card = new THREE.Mesh(planeGeometry, cardMaterial);

    const iconGeometry = new THREE.CircleGeometry(0.075, 32);
    const emailIcon = new THREE.Mesh(iconGeometry, new THREE.MeshBasicMaterial({ map: emailTexture }));
    const webIcon = new THREE.Mesh(iconGeometry, new THREE.MeshBasicMaterial({ map: webTexture }));
    const profileIcon = new THREE.Mesh(iconGeometry, new THREE.MeshBasicMaterial({ map: profileTexture }));
    const locationIcon = new THREE.Mesh(iconGeometry, new THREE.MeshBasicMaterial({ map: locationTexture }));
    const leftIcon = new THREE.Mesh(iconGeometry, new THREE.MeshBasicMaterial({ map: leftTexture }));
    const rightIcon = new THREE.Mesh(iconGeometry, new THREE.MeshBasicMaterial({ map: rightTexture }));

    const portfolioItem0 = new THREE.Mesh(planeGeometry, new THREE.MeshBasicMaterial({ map: portfolioItem0Texture }));
    const portfolioItem1 = new THREE.Mesh(planeGeometry, new THREE.MeshBasicMaterial({ map: portfolioItem1Texture }));
    const portfolioItem2 = new THREE.Mesh(planeGeometry, new THREE.MeshBasicMaterial({ map: portfolioItem2Texture }));

    profileIcon.position.set(-0.42, -0.5, 0);
    webIcon.position.set(-0.14, -0.5, 0);
    emailIcon.position.set(0.14, -0.5, 0);
    locationIcon.position.set(0.42, -0.5, 0);

    const portfolioGroup = new THREE.Group();
    portfolioGroup.position.set(0, 0.6, -0.01);
    portfolioGroup.add(portfolioItem0);
    portfolioGroup.add(leftIcon);
    portfolioGroup.add(rightIcon);
    leftIcon.position.set(-0.7, 0, 0);
    rightIcon.position.set(0.7, 0, 0);

    const avatar = await loadGLTF('../assets/models/softmind/scene.gltf');
    avatar.scene.scale.set(0.004, 0.004, 0.004);
    avatar.scene.position.set(0, -0.25, -0.3);

    const anchor = mindarThree.addAnchor(0);
    anchor.group.add(avatar.scene);
    anchor.group.add(card);
    anchor.group.add(emailIcon);
    anchor.group.add(webIcon);
    anchor.group.add(profileIcon);
    anchor.group.add(locationIcon);
    anchor.group.add(portfolioGroup);

    // Banner del grupo: aparece flotando arriba del target cuando se detecta
    const bannerElement = document.createElement('div');
    bannerElement.innerHTML = `
      <div style="
        background: linear-gradient(135deg, #FF6B6B 0%, #C8B6FF 100%);
        padding: 22px 36px;
        border-radius: 28px;
        font-family: 'Fraunces', serif;
        font-style: italic;
        font-weight: 700;
        font-size: 64px;
        line-height: 1.05;
        color: white;
        text-align: center;
        box-shadow: 0 18px 40px -10px rgba(0,0,0,0.35);
        white-space: nowrap;
      ">
        Guía 10 · Equipo
        <div style="
          font-family: 'Outfit', sans-serif;
          font-style: normal;
          font-size: 22px;
          font-weight: 500;
          letter-spacing: 0.04em;
          margin-top: 8px;
          opacity: 0.95;
        ">Mariam · Catalina · William</div>
      </div>
    `;
    const bannerObj = new CSS3DObject(bannerElement);
    bannerObj.position.set(0, 900, 0);
    bannerObj.scale.set(2.5, 2.5, 2.5);

    // Textbox que aparece al hacer click en íconos
    const textElement = document.createElement('div');
    const textObj = new CSS3DObject(textElement);
    textObj.position.set(0, -1000, 0);
    textObj.visible = false;
    textElement.style.cssText = `
      background: white;
      padding: 28px 36px;
      border-radius: 20px;
      font-family: 'Outfit', sans-serif;
      font-size: 50px;
      font-weight: 600;
      color: #1a1a2e;
      box-shadow: 0 12px 32px -6px rgba(0,0,0,0.3);
      text-align: center;
      white-space: nowrap;
    `;

    const cssAnchor = mindarThree.addCSSAnchor(0);
    cssAnchor.group.add(bannerObj);
    cssAnchor.group.add(textObj);

    leftIcon.userData.clickable = true;
    rightIcon.userData.clickable = true;
    emailIcon.userData.clickable = true;
    webIcon.userData.clickable = true;
    profileIcon.userData.clickable = true;
    locationIcon.userData.clickable = true;

    const portfolioItems = [portfolioItem0, portfolioItem1, portfolioItem2];
    let currentPortfolio = 0;

    document.body.addEventListener('click', (e) => {
      const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      const mouse = new THREE.Vector2(mouseX, mouseY);
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(scene.children, true);

      if (intersects.length === 0) return;

      let o = intersects[0].object;
      while (o.parent && !o.userData.clickable) o = o.parent;
      if (!o.userData.clickable) return;

      if (o === leftIcon || o === rightIcon) {
        currentPortfolio = o === leftIcon
          ? (currentPortfolio - 1 + portfolioItems.length) % portfolioItems.length
          : (currentPortfolio + 1) % portfolioItems.length;
        for (let i = 0; i < portfolioItems.length; i++) portfolioGroup.remove(portfolioItems[i]);
        portfolioGroup.add(portfolioItems[currentPortfolio]);
      } else if (o === webIcon) {
        textObj.visible = true;
        textElement.innerHTML = '🌐 github.com/ZyFalo/RA_Project';
      } else if (o === emailIcon) {
        textObj.visible = true;
        textElement.innerHTML = '✉️ equipo.guia10@correo.edu';
      } else if (o === profileIcon) {
        textObj.visible = true;
        textElement.innerHTML = '✨ Mariam · Catalina · William';
      } else if (o === locationIcon) {
        textObj.visible = true;
        textElement.innerHTML = '📍 Colombia · 2026';
      }
    });

    const clock = new THREE.Clock();
    await mindarThree.start();
    document.dispatchEvent(new CustomEvent('ar-ready'));

    renderer.setAnimationLoop(() => {
      const elapsed = clock.getElapsedTime();
      const iconScale = 1 + 0.2 * Math.sin(elapsed * 5);
      [webIcon, emailIcon, profileIcon, locationIcon].forEach((icon) => {
        icon.scale.set(iconScale, iconScale, iconScale);
      });

      // Banner bouncy
      const bannerY = 900 + Math.sin(elapsed * 2) * 30;
      bannerObj.position.set(0, bannerY, 0);

      const avatarZ = Math.min(0.3, -0.3 + elapsed * 0.5);
      avatar.scene.position.set(0, -0.25, avatarZ);

      renderer.render(scene, camera);
      cssRenderer.render(cssScene, camera);
    });
  };

  document.addEventListener('ar-start', start, { once: true });
});

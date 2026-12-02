// Garden Gnome Software - Skin
// Pano2VR 7.1.2/20913
// Filename: Paraiso do Tacantins.ggsk
// Generated 2026-05-20T11:26:46

function pano2vrSkin(player,base) {
	player.addVariable('vis_thumbnails', 2, false, { ignoreInState: 0  });
	player.addVariable('vis_phone_nodes', 2, false, { ignoreInState: 0  });
	player.addVariable('has_categories', 2, true, { ignoreInState: 0  });
	player.addVariable('categories_cloner_hasUp', 2, true, { ignoreInState: 0  });
	player.addVariable('categories_cloner_hasDown', 2, true, { ignoreInState: 0  });
	player.addVariable('resp_phone', 2, false, { ignoreInState: 1  });
	player.addVariable('opt_3d_preview', 2, true, { ignoreInState: 1  });
	var me=this;
	var skin=this;
	var flag=false;
	var hotspotTemplates={};
	var skinKeyPressedKey = 0;
	var skinKeyPressedText = '';
	this.player=player;
	player.setApiVersion(7);
	this.player.skinObj=this;
	this.divSkin=player.divSkin;
	this.ggUserdata=player.userdata;
	this.lastSize={ w: -1,h: -1 };
	var basePath="";
	var cssPrefix="";
	// auto detect base path
	if (base=='?') {
		var scripts = document.getElementsByTagName('script');
		for(var i=0;i<scripts.length;i++) {
			var src=scripts[i].src;
			if (src.indexOf('skin.js')>=0) {
				var p=src.lastIndexOf('/');
				if (p>=0) {
					basePath=src.substr(0,p+1);
				}
			}
		}
	} else
	if (base) {
		basePath=base;
	}
	this.elementMouseDown={};
	this.elementMouseOver={};
	var i;
	var hs,el,els,elo,ela,elHorScrollFg,elHorScrollBg,elVertScrollFg,elVertScrollBg,elCornerBg;
	var prefixes='Webkit,Moz,O,ms,Ms'.split(',');
	for(var i=0;i<prefixes.length;i++) {
		if (typeof document.body.style[prefixes[i] + 'Transform'] !== 'undefined') {
			cssPrefix='-' + prefixes[i].toLowerCase() + '-';
		}
	}
	
	player.setMargins(0,0,0,0);
	
	this.updateSize=function(startElement) {
		var stack=[];
		stack.push(startElement);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdatePosition) {
				e.ggUpdatePosition();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	
	player.addListener('changenode', function() { me.ggUserdata=player.userdata; });
	
	var parameterToTransform=function(p) {
		return p.def + 'translate(' + p.rx + 'px,' + p.ry + 'px) rotate(' + p.a + 'deg) scale(' + p.sx + ',' + p.sy + ')';
	}
	
	this.findElements=function(id,regex) {
		var r=[];
		var stack=[];
		var pat=new RegExp(id,'');
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (regex) {
				if (pat.test(e.ggId)) r.push(e);
			} else {
				if (e.ggId==id) r.push(e);
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
		return r;
	}
	
	this._=function(text, params) {
		return player._(text, params);
	}
	
	this.languageChanged=function() {
		var stack=[];
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdateText) {
				e.ggUpdateText();
			}
			if (e.ggUpdateAria) {
				e.ggUpdateAria();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	player.addListener('sizechanged', function () { me.updateSize(me.divSkin);});
	player.addListener('languagechanged', this.languageChanged);
	
	this.addSkin=function() {
		var hs='';
		this.ggCurrentTime=new Date().getTime();
		me._variable_resp_phone = {};
		me._variable_resp_phone.ggCurrentLogicState = -1;
		me._variable_resp_phone.logicBlock = function() {
			var newLogicState_resp_phone;
			if (
				((player.getViewerSize(true).width <= 1024))
			)
			{
				newLogicState_resp_phone = 0;
			}
			else {
				newLogicState_resp_phone = -1;
			}
			if (me._variable_resp_phone.ggCurrentLogicState != newLogicState_resp_phone) {
				me._variable_resp_phone.ggCurrentLogicState = newLogicState_resp_phone;
				if (me._variable_resp_phone.ggCurrentLogicState == 0) {
					player.setVariableValue('resp_phone', true);
				}
				else {
					player.setVariableValue('resp_phone', false);
				}
			}
		}
		el=me._image_6=document.createElement('div');
		els=me._image_6__img=document.createElement('img');
		els.className='ggskin ggskin_image_6';
		hs=basePath + 'images/image_6.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 6";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='cursor : pointer;';
		hs+='height : 54px;';
		hs+='opacity : 0.29999;';
		hs+='position : absolute;';
		hs+='right : 68px;';
		hs+='visibility : inherit;';
		hs+='width : 54px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_6.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._image_6.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((me.ggUserdata.tags.indexOf("sala_monitoramento") != -1)) || 
				((me.ggUserdata.tags.indexOf("pra\xe7a_ten") != -1)) || 
				((me.ggUserdata.tags.indexOf("Parque_dos_Buritis") != -1)) || 
				((me.ggUserdata.tags.indexOf("Av_Inglaterra") != -1)) || 
				((me.ggUserdata.tags.indexOf("Ginasio") != -1)) || 
				((me.ggUserdata.tags.indexOf("gabinete") != -1)) || 
				((me.ggUserdata.tags.indexOf("estadio") != -1)) || 
				((me.ggUserdata.tags.indexOf("Dist_santa_luzia") != -1)) || 
				((me.ggUserdata.tags.indexOf("Av_Para\xedso") != -1)) || 
				((me.ggUserdata.tags.indexOf("av_jose_alencar") != -1))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._image_6.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._image_6.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._image_6.style.transition='opacity 0s';
				if (me._image_6.ggCurrentLogicStateAlpha == 0) {
					me._image_6.style.visibility=me._image_6.ggVisible?'inherit':'hidden';
					me._image_6.style.opacity=1;
				}
				else {
					me._image_6.style.visibility=me._image_6.ggVisible?'inherit':'hidden';
					me._image_6.style.opacity=0.29999;
				}
			}
		}
		me._image_6.logicBlock_alpha();
		me._image_6.onclick=function (e) {
			me._fotos.ggVisible = !me._fotos.ggVisible;
			var flag=me._fotos.ggVisible;
			me._fotos.style.transition='none';
			me._fotos.style.visibility=((flag)&&(Number(me._fotos.style.opacity)>0||!me._fotos.style.opacity))?'inherit':'hidden';
		}
		me._image_6.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._image_6);
		el=me._image_7=document.createElement('div');
		els=me._image_7__img=document.createElement('img');
		els.className='ggskin ggskin_image_7';
		hs=basePath + 'images/image_7.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 7";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 11px;';
		hs+='height : 51px;';
		hs+='left : 72px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 51px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_7.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._image_7.onclick=function (e) {
			player.openUrl("https:\/\/www.facebook.com\/prefeituradeparaiso","");
		}
		me._image_7.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._image_7);
		el=me._bt_insta=document.createElement('div');
		els=me._bt_insta__img=document.createElement('img');
		els.className='ggskin ggskin_bt_insta';
		hs=basePath + 'images/bt_insta.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="bt_insta";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='height : 54px;';
		hs+='left : 10px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 54px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bt_insta.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._bt_insta.onclick=function (e) {
			player.openUrl("https:\/\/www.instagram.com\/prefeituradeparaiso\/","");
		}
		me._bt_insta.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._bt_insta);
		el=me._bt_site=document.createElement('div');
		els=me._bt_site__img=document.createElement('img');
		els.className='ggskin ggskin_bt_site';
		hs=basePath + 'images/bt_site.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="bt_site";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='cursor : pointer;';
		hs+='height : 54px;';
		hs+='left : 132px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 54px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bt_site.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._bt_site.onclick=function (e) {
			player.openUrl("https:\/\/paraiso.to.gov.br\/","");
		}
		me._bt_site.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._bt_site);
		el=me._bt_info=document.createElement('div');
		els=me._bt_info__img=document.createElement('img');
		els.className='ggskin ggskin_bt_info';
		hs=basePath + 'images/bt_info.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="bt_info";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='cursor : pointer;';
		hs+='height : 54px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 54px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bt_info.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._bt_info.onclick=function (e) {
			var flag=me._container_intro.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				me._container_intro.style.transition='none';
			} else {
				me._container_intro.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				me._container_intro.style.opacity='1';
				me._container_intro.style.visibility=me._container_intro.ggVisible?'inherit':'hidden';
			} else {
				me._container_intro.style.opacity='1';
				me._container_intro.style.visibility=me._container_intro.ggVisible?'inherit':'hidden';
			}
			me._container_intro.ggOpacitiyActive=!flag;
				player.playSound("Loc_01","1");
		}
		me._bt_info.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._bt_info);
		el=me._svg_2=document.createElement('div');
		els=me._svg_2__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		me._svg_2__img.setAttribute('src',basePath + 'images/svg_2.svg');
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg 2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 51px;';
		hs+='left : 10px;';
		hs+='position : absolute;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 203px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_2.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._svg_2.ggUpdatePosition=function (useTransition) {
		}
		el=me._rectangle_3=document.createElement('div');
		el.ggId="Rectangle 3";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #008b4e;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 100px;';
		hs+='cursor : pointer;';
		hs+='height : 23px;';
		hs+='left : 1px;';
		hs+='opacity : 0.5;';
		hs+='position : absolute;';
		hs+='top : 60px;';
		hs+='visibility : inherit;';
		hs+='width : 209px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._rectangle_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._rectangle_3.onclick=function (e) {
			var flag=me._menu.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				me._menu.style.transition='none';
			} else {
				me._menu.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				me._menu.style.opacity='0';
				me._menu.style.visibility='hidden';
			} else {
				me._menu.style.opacity='1';
				me._menu.style.visibility=me._menu.ggVisible?'inherit':'hidden';
			}
			me._menu.ggOpacitiyActive=!flag;
			var flag=me._menu.ggPositonActive;
			if (player.transitionsDisabled) {
				me._menu.style.transition='none';
			} else {
				me._menu.style.transition='all 1000ms ease 0ms';
			}
			if (flag) {
				me._menu.ggParameter.rx=0;me._menu.ggParameter.ry=0;
			} else {
				me._menu.ggParameter.rx=0;me._menu.ggParameter.ry=500;
			}
				me._menu.style.transform=parameterToTransform(me._menu.ggParameter);
			me._menu.ggPositonActive=!flag;
			var flag=me._rectangle_3.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				me._rectangle_3.style.transition='none';
			} else {
				me._rectangle_3.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				me._rectangle_3.style.opacity='0.5';
				me._rectangle_3.style.visibility=me._rectangle_3.ggVisible?'inherit':'hidden';
			} else {
				me._rectangle_3.style.opacity='1';
				me._rectangle_3.style.visibility=me._rectangle_3.ggVisible?'inherit':'hidden';
			}
			me._rectangle_3.ggOpacitiyActive=!flag;
			me._fechar.ggVisible = !me._fechar.ggVisible;
			var flag=me._fechar.ggVisible;
			me._fechar.style.transition='none';
			me._fechar.style.visibility=((flag)&&(Number(me._fechar.style.opacity)>0||!me._fechar.style.opacity))?'inherit':'hidden';
		}
		me._rectangle_3.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_1=document.createElement('div');
		els=me._text_1__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 1";
		el.ggDx=-76;
		el.ggDy=-2;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : rgba(255,255,255,1);';
		hs+='height : 25px;';
		hs+='left : calc(50% - ((76px + 0px) / 2) - 76px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((25px + 0px) / 2) - 2px);';
		hs+='visibility : inherit;';
		hs+='width : 76px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: inherit;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_1.ggUpdateText=function() {
			var params = [];
			var hs = player._("Menu", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_1.ggUpdateText();
		el.appendChild(els);
		me._text_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_1.ggUpdatePosition=function (useTransition) {
		}
		me._rectangle_3.appendChild(me._text_1);
		el=me._fechar=document.createElement('div');
		els=me._fechar__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Fechar";
		el.ggDx=70;
		el.ggDy=-2;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : rgba(255,255,255,1);';
		hs+='height : 25px;';
		hs+='left : calc(50% - ((76px + 0px) / 2) + 70px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((25px + 0px) / 2) - 2px);';
		hs+='visibility : hidden;';
		hs+='width : 76px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 13px;';
		hs+='font-weight: lighter;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._fechar.ggUpdateText=function() {
			var params = [];
			var hs = player._("Fechar", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._fechar.ggUpdateText();
		el.appendChild(els);
		me._fechar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._fechar.ggUpdatePosition=function (useTransition) {
		}
		me._rectangle_3.appendChild(me._fechar);
		me._svg_2.appendChild(me._rectangle_3);
		el=me._menu=document.createElement('div');
		el.ggId="Menu";
		el.ggParameter={ rx:0,ry:0,a:0,sx:0.95,sy:0.95,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 405px;';
		hs+='left : 0px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : -419px;';
		hs+='visibility : hidden;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		el.style.transform=parameterToTransform(el.ggParameter);
		me._menu.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._menu.ggUpdatePosition=function (useTransition) {
		}
		el=me._menu_1=document.createElement('div');
		el.ggId="Menu_1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 101.087%;';
		hs+='left : 0px;';
		hs+='opacity : 0.79999;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='0% 0%';
		me._menu_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._menu_1.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._menu_1);
		el=me._bt_escola=document.createElement('div');
		els=me._bt_escola__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Escola";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 367px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_escola.ggUpdateText=function() {
			var params = [];
			var hs = player._("Escola\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_escola.ggUpdateText();
		el.appendChild(els);
		me._bt_escola.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_escola.onclick=function (e) {
			player.openNext("{node47}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_escola.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_escola.style.transition='none';
			} else {
				me._bt_escola.style.transition='all 500ms ease 0ms';
			}
			me._bt_escola.ggParameter.rx=20;me._bt_escola.ggParameter.ry=0;
			me._bt_escola.style.transform=parameterToTransform(me._bt_escola.ggParameter);
			me.elementMouseOver['bt_escola']=true;
		}
		me._bt_escola.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_escola.style.transition='none';
			} else {
				me._bt_escola.style.transition='all 500ms ease 0ms';
			}
			me._bt_escola.ggParameter.rx=0;me._bt_escola.ggParameter.ry=0;
			me._bt_escola.style.transform=parameterToTransform(me._bt_escola.ggParameter);
			me.elementMouseOver['bt_escola']=false;
		}
		me._bt_escola.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_escola);
		el=me._bt_estdio=document.createElement('div');
		els=me._bt_estdio__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Est\xe1dio";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 331px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_estdio.ggUpdateText=function() {
			var params = [];
			var hs = player._("Est\xe1dio", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_estdio.ggUpdateText();
		el.appendChild(els);
		me._bt_estdio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_estdio.onclick=function (e) {
			player.openNext("{node113}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_estdio.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_estdio.style.transition='none';
			} else {
				me._bt_estdio.style.transition='all 500ms ease 0ms';
			}
			me._bt_estdio.ggParameter.rx=20;me._bt_estdio.ggParameter.ry=0;
			me._bt_estdio.style.transform=parameterToTransform(me._bt_estdio.ggParameter);
			me.elementMouseOver['bt_estdio']=true;
		}
		me._bt_estdio.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_estdio.style.transition='none';
			} else {
				me._bt_estdio.style.transition='all 500ms ease 0ms';
			}
			me._bt_estdio.ggParameter.rx=0;me._bt_estdio.ggParameter.ry=0;
			me._bt_estdio.style.transform=parameterToTransform(me._bt_estdio.ggParameter);
			me.elementMouseOver['bt_estdio']=false;
		}
		me._bt_estdio.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_estdio);
		el=me._bt_distrito_de_santa_rosa=document.createElement('div');
		els=me._bt_distrito_de_santa_rosa__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Distrito de Santa Rosa";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 295px;';
		hs+='visibility : inherit;';
		hs+='width : 196px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_distrito_de_santa_rosa.ggUpdateText=function() {
			var params = [];
			var hs = player._("Distrito de Santa Rosa", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_distrito_de_santa_rosa.ggUpdateText();
		el.appendChild(els);
		me._bt_distrito_de_santa_rosa.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_distrito_de_santa_rosa.onclick=function (e) {
			player.openNext("{node51}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_distrito_de_santa_rosa.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_distrito_de_santa_rosa.style.transition='none';
			} else {
				me._bt_distrito_de_santa_rosa.style.transition='all 500ms ease 0ms';
			}
			me._bt_distrito_de_santa_rosa.ggParameter.rx=20;me._bt_distrito_de_santa_rosa.ggParameter.ry=0;
			me._bt_distrito_de_santa_rosa.style.transform=parameterToTransform(me._bt_distrito_de_santa_rosa.ggParameter);
			me.elementMouseOver['bt_distrito_de_santa_rosa']=true;
		}
		me._bt_distrito_de_santa_rosa.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_distrito_de_santa_rosa.style.transition='none';
			} else {
				me._bt_distrito_de_santa_rosa.style.transition='all 500ms ease 0ms';
			}
			me._bt_distrito_de_santa_rosa.ggParameter.rx=0;me._bt_distrito_de_santa_rosa.ggParameter.ry=0;
			me._bt_distrito_de_santa_rosa.style.transform=parameterToTransform(me._bt_distrito_de_santa_rosa.ggParameter);
			me.elementMouseOver['bt_distrito_de_santa_rosa']=false;
		}
		me._bt_distrito_de_santa_rosa.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_distrito_de_santa_rosa);
		el=me._bt_ginsio=document.createElement('div');
		els=me._bt_ginsio__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Gin\xe1sio";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 259px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_ginsio.ggUpdateText=function() {
			var params = [];
			var hs = player._("Gin\xe1sio", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_ginsio.ggUpdateText();
		el.appendChild(els);
		me._bt_ginsio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_ginsio.onclick=function (e) {
			player.openNext("{node55}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_ginsio.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_ginsio.style.transition='none';
			} else {
				me._bt_ginsio.style.transition='all 500ms ease 0ms';
			}
			me._bt_ginsio.ggParameter.rx=20;me._bt_ginsio.ggParameter.ry=0;
			me._bt_ginsio.style.transform=parameterToTransform(me._bt_ginsio.ggParameter);
			me.elementMouseOver['bt_ginsio']=true;
		}
		me._bt_ginsio.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_ginsio.style.transition='none';
			} else {
				me._bt_ginsio.style.transition='all 500ms ease 0ms';
			}
			me._bt_ginsio.ggParameter.rx=0;me._bt_ginsio.ggParameter.ry=0;
			me._bt_ginsio.style.transform=parameterToTransform(me._bt_ginsio.ggParameter);
			me.elementMouseOver['bt_ginsio']=false;
		}
		me._bt_ginsio.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_ginsio);
		el=me._bt_ubs=document.createElement('div');
		els=me._bt_ubs__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_ubs";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 223px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_ubs.ggUpdateText=function() {
			var params = [];
			var hs = player._("UBS", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_ubs.ggUpdateText();
		el.appendChild(els);
		me._bt_ubs.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_ubs.onclick=function (e) {
			var flag=me._menu_ubs.ggPositonActive;
			if (player.transitionsDisabled) {
				me._menu_ubs.style.transition='none';
			} else {
				me._menu_ubs.style.transition='all 1000ms ease 0ms';
			}
			if (flag) {
				me._menu_ubs.ggParameter.rx=0;me._menu_ubs.ggParameter.ry=0;
			} else {
				me._menu_ubs.ggParameter.rx=220;me._menu_ubs.ggParameter.ry=0;
			}
				me._menu_ubs.style.transform=parameterToTransform(me._menu_ubs.ggParameter);
			me._menu_ubs.ggPositonActive=!flag;
		}
		me._bt_ubs.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_ubs.style.transition='none';
			} else {
				me._bt_ubs.style.transition='all 500ms ease 0ms';
			}
			me._bt_ubs.ggParameter.rx=20;me._bt_ubs.ggParameter.ry=0;
			me._bt_ubs.style.transform=parameterToTransform(me._bt_ubs.ggParameter);
			me.elementMouseOver['bt_ubs']=true;
		}
		me._bt_ubs.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_ubs.style.transition='none';
			} else {
				me._bt_ubs.style.transition='all 500ms ease 0ms';
			}
			me._bt_ubs.ggParameter.rx=0;me._bt_ubs.ggParameter.ry=0;
			me._bt_ubs.style.transform=parameterToTransform(me._bt_ubs.ggParameter);
			me.elementMouseOver['bt_ubs']=false;
		}
		me._bt_ubs.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_ubs);
		el=me._bt_praa_ten_kennedy=document.createElement('div');
		els=me._bt_praa_ten_kennedy__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Pra\xe7a Ten. Kennedy";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 188px;';
		hs+='visibility : inherit;';
		hs+='width : 194px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_praa_ten_kennedy.ggUpdateText=function() {
			var params = [];
			var hs = player._("Pra\xe7a Ten. Kennedy", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_praa_ten_kennedy.ggUpdateText();
		el.appendChild(els);
		me._bt_praa_ten_kennedy.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_praa_ten_kennedy.onclick=function (e) {
			player.openNext("{node59}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_praa_ten_kennedy.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_praa_ten_kennedy.style.transition='none';
			} else {
				me._bt_praa_ten_kennedy.style.transition='all 500ms ease 0ms';
			}
			me._bt_praa_ten_kennedy.ggParameter.rx=20;me._bt_praa_ten_kennedy.ggParameter.ry=0;
			me._bt_praa_ten_kennedy.style.transform=parameterToTransform(me._bt_praa_ten_kennedy.ggParameter);
			me.elementMouseOver['bt_praa_ten_kennedy']=true;
		}
		me._bt_praa_ten_kennedy.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_praa_ten_kennedy.style.transition='none';
			} else {
				me._bt_praa_ten_kennedy.style.transition='all 500ms ease 0ms';
			}
			me._bt_praa_ten_kennedy.ggParameter.rx=0;me._bt_praa_ten_kennedy.ggParameter.ry=0;
			me._bt_praa_ten_kennedy.style.transform=parameterToTransform(me._bt_praa_ten_kennedy.ggParameter);
			me.elementMouseOver['bt_praa_ten_kennedy']=false;
		}
		me._bt_praa_ten_kennedy.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_praa_ten_kennedy);
		el=me._bt_obras=document.createElement('div');
		els=me._bt_obras__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_obras";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 152px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_obras.ggUpdateText=function() {
			var params = [];
			var hs = player._("Obras", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_obras.ggUpdateText();
		el.appendChild(els);
		me._bt_obras.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_obras.onclick=function (e) {
			var flag=me._menu_obras.ggPositonActive;
			if (player.transitionsDisabled) {
				me._menu_obras.style.transition='none';
			} else {
				me._menu_obras.style.transition='all 1000ms ease 0ms';
			}
			if (flag) {
				me._menu_obras.ggParameter.rx=0;me._menu_obras.ggParameter.ry=0;
			} else {
				me._menu_obras.ggParameter.rx=220;me._menu_obras.ggParameter.ry=0;
			}
				me._menu_obras.style.transform=parameterToTransform(me._menu_obras.ggParameter);
			me._menu_obras.ggPositonActive=!flag;
		}
		me._bt_obras.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_obras.style.transition='none';
			} else {
				me._bt_obras.style.transition='all 500ms ease 0ms';
			}
			me._bt_obras.ggParameter.rx=20;me._bt_obras.ggParameter.ry=0;
			me._bt_obras.style.transform=parameterToTransform(me._bt_obras.ggParameter);
			me.elementMouseOver['bt_obras']=true;
		}
		me._bt_obras.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_obras.style.transition='none';
			} else {
				me._bt_obras.style.transition='all 500ms ease 0ms';
			}
			me._bt_obras.ggParameter.rx=0;me._bt_obras.ggParameter.ry=0;
			me._bt_obras.style.transform=parameterToTransform(me._bt_obras.ggParameter);
			me.elementMouseOver['bt_obras']=false;
		}
		me._bt_obras.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_obras);
		el=me._bt_centro=document.createElement('div');
		els=me._bt_centro__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Centro";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 116px;';
		hs+='visibility : inherit;';
		hs+='width : 196px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_centro.ggUpdateText=function() {
			var params = [];
			var hs = player._("Centro de Conven\xe7\xf5es", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_centro.ggUpdateText();
		el.appendChild(els);
		me._bt_centro.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_centro.onclick=function (e) {
			player.openNext("{node13}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_centro.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_centro.style.transition='none';
			} else {
				me._bt_centro.style.transition='all 500ms ease 0ms';
			}
			me._bt_centro.ggParameter.rx=20;me._bt_centro.ggParameter.ry=0;
			me._bt_centro.style.transform=parameterToTransform(me._bt_centro.ggParameter);
			me.elementMouseOver['bt_centro']=true;
		}
		me._bt_centro.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_centro.style.transition='none';
			} else {
				me._bt_centro.style.transition='all 500ms ease 0ms';
			}
			me._bt_centro.ggParameter.rx=0;me._bt_centro.ggParameter.ry=0;
			me._bt_centro.style.transform=parameterToTransform(me._bt_centro.ggParameter);
			me.elementMouseOver['bt_centro']=false;
		}
		me._bt_centro.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_centro);
		el=me._bt_escadaria=document.createElement('div');
		els=me._bt_escadaria__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Escadaria";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 80px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_escadaria.ggUpdateText=function() {
			var params = [];
			var hs = player._("Escadaria", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_escadaria.ggUpdateText();
		el.appendChild(els);
		me._bt_escadaria.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_escadaria.onclick=function (e) {
			player.openNext("{node97}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_escadaria.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_escadaria.style.transition='none';
			} else {
				me._bt_escadaria.style.transition='all 500ms ease 0ms';
			}
			me._bt_escadaria.ggParameter.rx=20;me._bt_escadaria.ggParameter.ry=0;
			me._bt_escadaria.style.transform=parameterToTransform(me._bt_escadaria.ggParameter);
			me.elementMouseOver['bt_escadaria']=true;
		}
		me._bt_escadaria.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_escadaria.style.transition='none';
			} else {
				me._bt_escadaria.style.transition='all 500ms ease 0ms';
			}
			me._bt_escadaria.ggParameter.rx=0;me._bt_escadaria.ggParameter.ry=0;
			me._bt_escadaria.style.transform=parameterToTransform(me._bt_escadaria.ggParameter);
			me.elementMouseOver['bt_escadaria']=false;
		}
		me._bt_escadaria.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_escadaria);
		el=me._bt_serra_do_estrondo=document.createElement('div');
		els=me._bt_serra_do_estrondo__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Serra do Estrondo";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 44px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_serra_do_estrondo.ggUpdateText=function() {
			var params = [];
			var hs = player._("Serra do Estrondo", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_serra_do_estrondo.ggUpdateText();
		el.appendChild(els);
		me._bt_serra_do_estrondo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_serra_do_estrondo.onclick=function (e) {
			player.openNext("{node96}","");
			me._rectangle_3.onclick.call(me._rectangle_3);
		}
		me._bt_serra_do_estrondo.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_serra_do_estrondo.style.transition='none';
			} else {
				me._bt_serra_do_estrondo.style.transition='all 500ms ease 0ms';
			}
			me._bt_serra_do_estrondo.ggParameter.rx=20;me._bt_serra_do_estrondo.ggParameter.ry=0;
			me._bt_serra_do_estrondo.style.transform=parameterToTransform(me._bt_serra_do_estrondo.ggParameter);
			me.elementMouseOver['bt_serra_do_estrondo']=true;
		}
		me._bt_serra_do_estrondo.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_serra_do_estrondo.style.transition='none';
			} else {
				me._bt_serra_do_estrondo.style.transition='all 500ms ease 0ms';
			}
			me._bt_serra_do_estrondo.ggParameter.rx=0;me._bt_serra_do_estrondo.ggParameter.ry=0;
			me._bt_serra_do_estrondo.style.transform=parameterToTransform(me._bt_serra_do_estrondo.ggParameter);
			me.elementMouseOver['bt_serra_do_estrondo']=false;
		}
		me._bt_serra_do_estrondo.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_serra_do_estrondo);
		el=me._bt_prefeitura=document.createElement('div');
		els=me._bt_prefeitura__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_Prefeitura";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : pointer;';
		hs+='height : 38px;';
		hs+='left : 11px;';
		hs+='position : absolute;';
		hs+='top : 9px;';
		hs+='visibility : inherit;';
		hs+='width : 154px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 16px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._bt_prefeitura.ggUpdateText=function() {
			var params = [];
			var hs = player._("Prefeitura", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_prefeitura.ggUpdateText();
		el.appendChild(els);
		me._bt_prefeitura.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_prefeitura.onclick=function (e) {
			var flag=me._menu_pref.ggPositonActive;
			if (player.transitionsDisabled) {
				me._menu_pref.style.transition='none';
			} else {
				me._menu_pref.style.transition='all 1000ms ease 0ms';
			}
			if (flag) {
				me._menu_pref.ggParameter.rx=0;me._menu_pref.ggParameter.ry=0;
			} else {
				me._menu_pref.ggParameter.rx=220;me._menu_pref.ggParameter.ry=0;
			}
				me._menu_pref.style.transform=parameterToTransform(me._menu_pref.ggParameter);
			me._menu_pref.ggPositonActive=!flag;
		}
		me._bt_prefeitura.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._bt_prefeitura.style.transition='none';
			} else {
				me._bt_prefeitura.style.transition='all 500ms ease 0ms';
			}
			me._bt_prefeitura.ggParameter.rx=20;me._bt_prefeitura.ggParameter.ry=0;
			me._bt_prefeitura.style.transform=parameterToTransform(me._bt_prefeitura.ggParameter);
			me.elementMouseOver['bt_prefeitura']=true;
		}
		me._bt_prefeitura.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._bt_prefeitura.style.transition='none';
			} else {
				me._bt_prefeitura.style.transition='all 500ms ease 0ms';
			}
			me._bt_prefeitura.ggParameter.rx=0;me._bt_prefeitura.ggParameter.ry=0;
			me._bt_prefeitura.style.transform=parameterToTransform(me._bt_prefeitura.ggParameter);
			me.elementMouseOver['bt_prefeitura']=false;
		}
		me._bt_prefeitura.ggUpdatePosition=function (useTransition) {
		}
		me._menu.appendChild(me._bt_prefeitura);
		me._svg_2.appendChild(me._menu);
		el=me._menu_obras=document.createElement('div');
		el.ggId="Menu_obras";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 416px;';
		hs+='left : -226px;';
		hs+='position : absolute;';
		hs+='top : 97px;';
		hs+='visibility : inherit;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._menu_obras.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._menu_obras.ggUpdatePosition=function (useTransition) {
		}
		el=me._bg_menu_20=document.createElement('div');
		el.ggId="bg_menu_2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 416px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bg_menu_20.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bg_menu_20.ggUpdatePosition=function (useTransition) {
		}
		me._menu_obras.appendChild(me._bg_menu_20);
		el=me._cloner_obra=document.createElement('div');
		el.ggNumRepeat = 1;
		el.ggNumRows = 0;
		el.ggNumCols = 0;
		el.ggCloneOffset = 0;
		el.ggCloneOffsetChanged = false;
		el.ggWidth = 187;
		el.ggHeight = 27;
		el.ggUpdating = false;
		el.ggFilter = [];
		el.ggFilterHsSkinId = '';
		el.ggInstances = [];
		el.ggNumFilterPassed = 0;
		el.getFilteredNodes = function(tourNodes, filter) {
			var filteredNodes = [];
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var passed = true;
				var nodeData = player.getNodeUserdata(nodeId);
				if (filter.length > 0) {
					for (var j=0; j < filter.length; j++) {
						if (nodeData['tags'].indexOf(filter[j].trim()) == -1) passed = false;
					}
				}
				if (passed) {
					filteredNodes.push(nodeId);
				}
			}
			return filteredNodes;
		}
		el.ggUpdate = function(filter) {
			if(me._cloner_obra.ggUpdating == true) return;
			me._cloner_obra.ggUpdating = true;
			var el=me._cloner_obra;
			var curNumCols = 0;
			curNumCols = me._cloner_obra.ggNumRepeat;
			if (curNumCols < 1) curNumCols = 1;
			if (typeof filter=='object') {
				el.ggFilter = filter;
			} else {
				filter = el.ggFilter;
			};
			if (me.ggTag) filter.push(me.ggTag);
			filter=filter.sort();
			if ((el.ggNumCols == curNumCols) && (el.ggInstances.length > 0) && (filter.length === el.ggCurrentFilter.length) && (filter.every(function(value, index) { return value === el.ggCurrentFilter[index] }) )) {
				me._cloner_obra.ggUpdating = false;
				return;
			} else {
				el.ggNumRows = 1;
				el.ggNumCols = curNumCols;
			var centerOffsetHor = 0;
			var centerOffsetVert = 0;
				me._cloner_obra.ggCloneOffsetChanged = false;
			}
			el.ggCurrentFilter = filter;
			el.ggInstances = [];
			if (el.hasChildNodes() == true) {
				while (el.firstChild) {
					el.removeChild(el.firstChild);
				}
			}
			var tourNodes = player.getNodeIds();
			if (tourNodes.length == 0) {
				me._cloner_obra.ggUpdating = false;
				return;
			}
			var row = 0;
			var column = 0;
			var currentIndex = 0;
			var keepCloning = true;
			tourNodes = me._cloner_obra.getFilteredNodes(tourNodes, filter);
			me._cloner_obra.ggNumFilterPassed = tourNodes.length;
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var nodeData = player.getNodeUserdata(nodeId);
				if (!keepCloning || i < me._cloner_obra.ggCloneOffset) continue;
				var parameter={};
				parameter.top = centerOffsetVert + (row * me._cloner_obra.ggHeight) + 'px';
				parameter.left = centerOffsetHor + (column * me._cloner_obra.ggWidth) + 'px';
				parameter.width=me._cloner_obra.ggWidth + 'px';
				parameter.height=me._cloner_obra.ggHeight + 'px';
				parameter.index=currentIndex;
				parameter.title=nodeData['title'];
				var inst = new SkinCloner_cloner_obra_Class(nodeId, me, el, parameter);
				currentIndex++;
				el.ggInstances.push(inst);
				el.appendChild(inst.__div);
				inst.__div.ggObj=inst;
				skin.updateSize(inst.__div);
				column++;
				if (column >= el.ggNumCols) {
					column = 0;
					row++;
					el.ggNumRows++;
				}
			}
			me._cloner_obra.ggNodeCount = me._cloner_obra.ggNumFilterPassed;
			me._cloner_obra.ggUpdating = false;
			player.triggerEvent('clonerchanged');
			if (me._cloner_obra.parentNode && me._cloner_obra.parentNode.classList.contains('ggskin_subelement') && me._cloner_obra.parentNode.parentNode.classList.contains('ggskin_scrollarea')) me._cloner_obra.parentNode.parentNode.ggUpdatePosition();
		}
		el.ggFilter = [];
		el.ggFilter[0] = "Obras";
		el.ggId="Cloner_obra";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_cloner ";
		el.ggType='cloner';
		hs ='';
		hs+='height : 27px;';
		hs+='left : 14px;';
		hs+='overflow : visible;';
		hs+='position : absolute;';
		hs+='top : 53px;';
		hs+='visibility : inherit;';
		hs+='width : 187px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._cloner_obra.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._cloner_obra.ggUpdateConditionNodeChange=function () {
			var cnode=player.getCurrentNode();
			for(var i=0; i<me._cloner_obra.childNodes.length; i++) {
				var child=me._cloner_obra.childNodes[i];
				if (child.ggObj && child.ggObj.ggNodeId==cnode) {
			        var childOffX = child.offsetLeft;
			        var childOffY = child.offsetTop;
					var p = child.parentElement;
			        while (p != null && p!==this.divSkin) {
						if (p.ggType && p.ggType == 'scrollarea') {
							p.ggScrollIntoView(childOffX, childOffY, child.clientWidth, child.clientHeight);
						}
						childOffX += p.offsetLeft;
						childOffY += p.offsetTop;
						p = p.parentElement;
					}
				}
			}
		}
		me._cloner_obra.ggUpdatePosition=function (useTransition) {
			me._cloner_obra.ggUpdate();
		}
		me._menu_obras.appendChild(me._cloner_obra);
		el=me._text_obraas=document.createElement('div');
		els=me._text_obraas__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text_Obraas";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 22px;';
		hs+='left : 14px;';
		hs+='position : absolute;';
		hs+='top : 9px;';
		hs+='visibility : inherit;';
		hs+='width : 172px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='font-size: 14px;';
		hs+='font-weight: 600;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_obraas.ggUpdateText=function() {
			var params = [];
			var hs = player._("Obras", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_obraas.ggUpdateText();
		el.appendChild(els);
		me._text_obraas.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_obraas.ggUpdatePosition=function (useTransition) {
		}
		el=me._svg_3=document.createElement('div');
		els=me._svg_3__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xNS40MSA3LjQxTDE0IDZsLTYgNiA2IDYgMS40MS0xLjQxTDEwLjgzIDEyeiIvPgo8L3N2Zz4K';
		me._svg_3__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg 3";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='left : 167px;';
		hs+='position : absolute;';
		hs+='top : -1px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_3.onclick=function (e) {
			if (player.transitionsDisabled) {
				me._menu_obras.style.transition='none';
			} else {
				me._menu_obras.style.transition='all 1000ms ease-out 0ms';
			}
			me._menu_obras.ggParameter.rx=-220;me._menu_obras.ggParameter.ry=0;
			me._menu_obras.style.transform=parameterToTransform(me._menu_obras.ggParameter);
		}
		me._svg_3.ggUpdatePosition=function (useTransition) {
		}
		me._text_obraas.appendChild(me._svg_3);
		me._menu_obras.appendChild(me._text_obraas);
		me._svg_2.appendChild(me._menu_obras);
		el=me._menu_pref=document.createElement('div');
		el.ggId="Menu_Pref";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 226px;';
		hs+='left : -226px;';
		hs+='position : absolute;';
		hs+='top : 97px;';
		hs+='visibility : inherit;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._menu_pref.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._menu_pref.ggUpdatePosition=function (useTransition) {
		}
		el=me._bg_menu_2=document.createElement('div');
		el.ggId="bg_menu_2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 100%;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bg_menu_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bg_menu_2.ggUpdatePosition=function (useTransition) {
		}
		me._menu_pref.appendChild(me._bg_menu_2);
		el=me._cloner_pref=document.createElement('div');
		el.ggNumRepeat = 1;
		el.ggNumRows = 0;
		el.ggNumCols = 0;
		el.ggCloneOffset = 0;
		el.ggCloneOffsetChanged = false;
		el.ggWidth = 187;
		el.ggHeight = 27;
		el.ggUpdating = false;
		el.ggFilter = [];
		el.ggFilterHsSkinId = '';
		el.ggInstances = [];
		el.ggNumFilterPassed = 0;
		el.getFilteredNodes = function(tourNodes, filter) {
			var filteredNodes = [];
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var passed = true;
				var nodeData = player.getNodeUserdata(nodeId);
				if (filter.length > 0) {
					for (var j=0; j < filter.length; j++) {
						if (nodeData['tags'].indexOf(filter[j].trim()) == -1) passed = false;
					}
				}
				if (passed) {
					filteredNodes.push(nodeId);
				}
			}
			return filteredNodes;
		}
		el.ggUpdate = function(filter) {
			if(me._cloner_pref.ggUpdating == true) return;
			me._cloner_pref.ggUpdating = true;
			var el=me._cloner_pref;
			var curNumCols = 0;
			curNumCols = me._cloner_pref.ggNumRepeat;
			if (curNumCols < 1) curNumCols = 1;
			if (typeof filter=='object') {
				el.ggFilter = filter;
			} else {
				filter = el.ggFilter;
			};
			if (me.ggTag) filter.push(me.ggTag);
			filter=filter.sort();
			if ((el.ggNumCols == curNumCols) && (el.ggInstances.length > 0) && (filter.length === el.ggCurrentFilter.length) && (filter.every(function(value, index) { return value === el.ggCurrentFilter[index] }) )) {
				me._cloner_pref.ggUpdating = false;
				return;
			} else {
				el.ggNumRows = 1;
				el.ggNumCols = curNumCols;
			var centerOffsetHor = 0;
			var centerOffsetVert = 0;
				me._cloner_pref.ggCloneOffsetChanged = false;
			}
			el.ggCurrentFilter = filter;
			el.ggInstances = [];
			if (el.hasChildNodes() == true) {
				while (el.firstChild) {
					el.removeChild(el.firstChild);
				}
			}
			var tourNodes = player.getNodeIds();
			if (tourNodes.length == 0) {
				me._cloner_pref.ggUpdating = false;
				return;
			}
			var row = 0;
			var column = 0;
			var currentIndex = 0;
			var keepCloning = true;
			tourNodes = me._cloner_pref.getFilteredNodes(tourNodes, filter);
			me._cloner_pref.ggNumFilterPassed = tourNodes.length;
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var nodeData = player.getNodeUserdata(nodeId);
				if (!keepCloning || i < me._cloner_pref.ggCloneOffset) continue;
				var parameter={};
				parameter.top = centerOffsetVert + (row * me._cloner_pref.ggHeight) + 'px';
				parameter.left = centerOffsetHor + (column * me._cloner_pref.ggWidth) + 'px';
				parameter.width=me._cloner_pref.ggWidth + 'px';
				parameter.height=me._cloner_pref.ggHeight + 'px';
				parameter.index=currentIndex;
				parameter.title=nodeData['title'];
				var inst = new SkinCloner_cloner_pref_Class(nodeId, me, el, parameter);
				currentIndex++;
				el.ggInstances.push(inst);
				el.appendChild(inst.__div);
				inst.__div.ggObj=inst;
				skin.updateSize(inst.__div);
				column++;
				if (column >= el.ggNumCols) {
					column = 0;
					row++;
					el.ggNumRows++;
				}
			}
			me._cloner_pref.ggNodeCount = me._cloner_pref.ggNumFilterPassed;
			me._cloner_pref.ggUpdating = false;
			player.triggerEvent('clonerchanged');
			if (me._cloner_pref.parentNode && me._cloner_pref.parentNode.classList.contains('ggskin_subelement') && me._cloner_pref.parentNode.parentNode.classList.contains('ggskin_scrollarea')) me._cloner_pref.parentNode.parentNode.ggUpdatePosition();
		}
		el.ggFilter = [];
		el.ggFilter[0] = "menu_pref";
		el.ggId="Cloner_pref";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_cloner ";
		el.ggType='cloner';
		hs ='';
		hs+='height : 27px;';
		hs+='left : 14px;';
		hs+='overflow : visible;';
		hs+='position : absolute;';
		hs+='top : 53px;';
		hs+='visibility : inherit;';
		hs+='width : 187px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._cloner_pref.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._cloner_pref.ggUpdateConditionNodeChange=function () {
			var cnode=player.getCurrentNode();
			for(var i=0; i<me._cloner_pref.childNodes.length; i++) {
				var child=me._cloner_pref.childNodes[i];
				if (child.ggObj && child.ggObj.ggNodeId==cnode) {
			        var childOffX = child.offsetLeft;
			        var childOffY = child.offsetTop;
					var p = child.parentElement;
			        while (p != null && p!==this.divSkin) {
						if (p.ggType && p.ggType == 'scrollarea') {
							p.ggScrollIntoView(childOffX, childOffY, child.clientWidth, child.clientHeight);
						}
						childOffX += p.offsetLeft;
						childOffY += p.offsetTop;
						p = p.parentElement;
					}
				}
			}
		}
		me._cloner_pref.ggUpdatePosition=function (useTransition) {
			me._cloner_pref.ggUpdate();
		}
		me._menu_pref.appendChild(me._cloner_pref);
		el=me._text_pref=document.createElement('div');
		els=me._text_pref__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text_pref";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 22px;';
		hs+='left : 14px;';
		hs+='position : absolute;';
		hs+='top : 9px;';
		hs+='visibility : inherit;';
		hs+='width : 172px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='font-size: 14px;';
		hs+='font-weight: 600;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_pref.ggUpdateText=function() {
			var params = [];
			var hs = player._("Prefeitura", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_pref.ggUpdateText();
		el.appendChild(els);
		me._text_pref.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_pref.ggUpdatePosition=function (useTransition) {
		}
		el=me._svg_3_1=document.createElement('div');
		els=me._svg_3_1__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xNS40MSA3LjQxTDE0IDZsLTYgNiA2IDYgMS40MS0xLjQxTDEwLjgzIDEyeiIvPgo8L3N2Zz4K';
		me._svg_3_1__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg 3_1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='left : 167px;';
		hs+='position : absolute;';
		hs+='top : -1px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_3_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_3_1.onclick=function (e) {
			if (player.transitionsDisabled) {
				me._menu_pref.style.transition='none';
			} else {
				me._menu_pref.style.transition='all 1000ms ease-out 0ms';
			}
			me._menu_pref.ggParameter.rx=-220;me._menu_pref.ggParameter.ry=0;
			me._menu_pref.style.transform=parameterToTransform(me._menu_pref.ggParameter);
		}
		me._svg_3_1.ggUpdatePosition=function (useTransition) {
		}
		me._text_pref.appendChild(me._svg_3_1);
		me._menu_pref.appendChild(me._text_pref);
		me._svg_2.appendChild(me._menu_pref);
		el=me._menu_ubs=document.createElement('div');
		el.ggId="Menu_UBS";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 162px;';
		hs+='left : -226px;';
		hs+='position : absolute;';
		hs+='top : 97px;';
		hs+='visibility : inherit;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._menu_ubs.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._menu_ubs.ggUpdatePosition=function (useTransition) {
		}
		el=me._bg_menu_ubs=document.createElement('div');
		el.ggId="bg_menu_ubs";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 15px;';
		hs+='height : 100%;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bg_menu_ubs.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bg_menu_ubs.ggUpdatePosition=function (useTransition) {
		}
		me._menu_ubs.appendChild(me._bg_menu_ubs);
		el=me._cloner_ubs=document.createElement('div');
		el.ggNumRepeat = 1;
		el.ggNumRows = 0;
		el.ggNumCols = 0;
		el.ggCloneOffset = 0;
		el.ggCloneOffsetChanged = false;
		el.ggWidth = 187;
		el.ggHeight = 27;
		el.ggUpdating = false;
		el.ggFilter = [];
		el.ggFilterHsSkinId = '';
		el.ggInstances = [];
		el.ggNumFilterPassed = 0;
		el.getFilteredNodes = function(tourNodes, filter) {
			var filteredNodes = [];
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var passed = true;
				var nodeData = player.getNodeUserdata(nodeId);
				if (filter.length > 0) {
					for (var j=0; j < filter.length; j++) {
						if (nodeData['tags'].indexOf(filter[j].trim()) == -1) passed = false;
					}
				}
				if (passed) {
					filteredNodes.push(nodeId);
				}
			}
			return filteredNodes;
		}
		el.ggUpdate = function(filter) {
			if(me._cloner_ubs.ggUpdating == true) return;
			me._cloner_ubs.ggUpdating = true;
			var el=me._cloner_ubs;
			var curNumCols = 0;
			curNumCols = me._cloner_ubs.ggNumRepeat;
			if (curNumCols < 1) curNumCols = 1;
			if (typeof filter=='object') {
				el.ggFilter = filter;
			} else {
				filter = el.ggFilter;
			};
			if (me.ggTag) filter.push(me.ggTag);
			filter=filter.sort();
			if ((el.ggNumCols == curNumCols) && (el.ggInstances.length > 0) && (filter.length === el.ggCurrentFilter.length) && (filter.every(function(value, index) { return value === el.ggCurrentFilter[index] }) )) {
				me._cloner_ubs.ggUpdating = false;
				return;
			} else {
				el.ggNumRows = 1;
				el.ggNumCols = curNumCols;
			var centerOffsetHor = 0;
			var centerOffsetVert = 0;
				me._cloner_ubs.ggCloneOffsetChanged = false;
			}
			el.ggCurrentFilter = filter;
			el.ggInstances = [];
			if (el.hasChildNodes() == true) {
				while (el.firstChild) {
					el.removeChild(el.firstChild);
				}
			}
			var tourNodes = player.getNodeIds();
			if (tourNodes.length == 0) {
				me._cloner_ubs.ggUpdating = false;
				return;
			}
			var row = 0;
			var column = 0;
			var currentIndex = 0;
			var keepCloning = true;
			tourNodes = me._cloner_ubs.getFilteredNodes(tourNodes, filter);
			me._cloner_ubs.ggNumFilterPassed = tourNodes.length;
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var nodeData = player.getNodeUserdata(nodeId);
				if (!keepCloning || i < me._cloner_ubs.ggCloneOffset) continue;
				var parameter={};
				parameter.top = centerOffsetVert + (row * me._cloner_ubs.ggHeight) + 'px';
				parameter.left = centerOffsetHor + (column * me._cloner_ubs.ggWidth) + 'px';
				parameter.width=me._cloner_ubs.ggWidth + 'px';
				parameter.height=me._cloner_ubs.ggHeight + 'px';
				parameter.index=currentIndex;
				parameter.title=nodeData['title'];
				var inst = new SkinCloner_cloner_ubs_Class(nodeId, me, el, parameter);
				currentIndex++;
				el.ggInstances.push(inst);
				el.appendChild(inst.__div);
				inst.__div.ggObj=inst;
				skin.updateSize(inst.__div);
				column++;
				if (column >= el.ggNumCols) {
					column = 0;
					row++;
					el.ggNumRows++;
				}
			}
			me._cloner_ubs.ggNodeCount = me._cloner_ubs.ggNumFilterPassed;
			me._cloner_ubs.ggUpdating = false;
			player.triggerEvent('clonerchanged');
			if (me._cloner_ubs.parentNode && me._cloner_ubs.parentNode.classList.contains('ggskin_subelement') && me._cloner_ubs.parentNode.parentNode.classList.contains('ggskin_scrollarea')) me._cloner_ubs.parentNode.parentNode.ggUpdatePosition();
		}
		el.ggFilter = [];
		el.ggFilter[0] = "Menu_ubs";
		el.ggId="Cloner_UBS";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_cloner ";
		el.ggType='cloner';
		hs ='';
		hs+='height : 27px;';
		hs+='left : 14px;';
		hs+='overflow : visible;';
		hs+='position : absolute;';
		hs+='top : 53px;';
		hs+='visibility : inherit;';
		hs+='width : 187px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._cloner_ubs.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._cloner_ubs.ggUpdateConditionNodeChange=function () {
			var cnode=player.getCurrentNode();
			for(var i=0; i<me._cloner_ubs.childNodes.length; i++) {
				var child=me._cloner_ubs.childNodes[i];
				if (child.ggObj && child.ggObj.ggNodeId==cnode) {
			        var childOffX = child.offsetLeft;
			        var childOffY = child.offsetTop;
					var p = child.parentElement;
			        while (p != null && p!==this.divSkin) {
						if (p.ggType && p.ggType == 'scrollarea') {
							p.ggScrollIntoView(childOffX, childOffY, child.clientWidth, child.clientHeight);
						}
						childOffX += p.offsetLeft;
						childOffY += p.offsetTop;
						p = p.parentElement;
					}
				}
			}
		}
		me._cloner_ubs.ggUpdatePosition=function (useTransition) {
			me._cloner_ubs.ggUpdate();
		}
		me._menu_ubs.appendChild(me._cloner_ubs);
		el=me._text_ubs=document.createElement('div');
		els=me._text_ubs__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text_ubs";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 22px;';
		hs+='left : 14px;';
		hs+='position : absolute;';
		hs+='top : 9px;';
		hs+='visibility : inherit;';
		hs+='width : 172px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='font-size: 14px;';
		hs+='font-weight: 600;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_ubs.ggUpdateText=function() {
			var params = [];
			var hs = player._("UBS", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_ubs.ggUpdateText();
		el.appendChild(els);
		me._text_ubs.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_ubs.ggUpdatePosition=function (useTransition) {
		}
		el=me._svg_3_ubs=document.createElement('div');
		els=me._svg_3_ubs__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xNS40MSA3LjQxTDE0IDZsLTYgNiA2IDYgMS40MS0xLjQxTDEwLjgzIDEyeiIvPgo8L3N2Zz4K';
		me._svg_3_ubs__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg 3_ubs";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='left : 167px;';
		hs+='position : absolute;';
		hs+='top : -1px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_3_ubs.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_3_ubs.onclick=function (e) {
			if (player.transitionsDisabled) {
				me._menu_ubs.style.transition='none';
			} else {
				me._menu_ubs.style.transition='all 1000ms ease-out 0ms';
			}
			me._menu_ubs.ggParameter.rx=-220;me._menu_ubs.ggParameter.ry=0;
			me._menu_ubs.style.transform=parameterToTransform(me._menu_ubs.ggParameter);
		}
		me._svg_3_ubs.ggUpdatePosition=function (useTransition) {
		}
		me._text_ubs.appendChild(me._svg_3_ubs);
		me._menu_ubs.appendChild(me._text_ubs);
		me._svg_2.appendChild(me._menu_ubs);
		me.divSkin.appendChild(me._svg_2);
		el=me._container_intro=document.createElement('div');
		el.ggId="Container_intro";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._container_intro.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._container_intro.ggUpdatePosition=function (useTransition) {
		}
		el=me._rectangle_1_1=document.createElement('div');
		el.ggId="Rectangle 1_1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._rectangle_1_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._rectangle_1_1.ggUpdatePosition=function (useTransition) {
		}
		me._container_intro.appendChild(me._rectangle_1_1);
		el=me._image_5=document.createElement('div');
		els=me._image_5__img=document.createElement('img');
		els.className='ggskin ggskin_image_5';
		hs=basePath + 'images/image_5.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 5";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 231px;';
		hs+='left : calc(50% - ((400px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((231px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 400px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_5.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_5.ggUpdatePosition=function (useTransition) {
		}
		el=me._rectangle_pular=document.createElement('div');
		el.ggId="Rectangle_pular";
		el.ggDx=0;
		el.ggDy=216;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 99px;';
		hs+='height : 67px;';
		hs+='left : calc(50% - ((278px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((67px + 0px) / 2) + 216px);';
		hs+='visibility : inherit;';
		hs+='width : 278px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._rectangle_pular.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._rectangle_pular.onclick=function (e) {
			me._container_intro.style.transition='none';
			me._container_intro.style.opacity='0';
			me._container_intro.style.visibility='hidden';
				player.stopSound("Loc_01");
		}
		me._rectangle_pular.ggUpdatePosition=function (useTransition) {
		}
		el=me._boto_pular=document.createElement('div');
		els=me._boto_pular__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Bot\xe3o_pular";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : rgba(0,71,43,1);';
		hs+='height : 72px;';
		hs+='left : calc(50% - ((244px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((72px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 244px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 21px;';
		hs+='font-weight: 600;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._boto_pular.ggUpdateText=function() {
			var params = [];
			var hs = player._("Pular Introdu\xe7\xe3o", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._boto_pular.ggUpdateText();
		el.appendChild(els);
		me._boto_pular.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._boto_pular.ggUpdatePosition=function (useTransition) {
		}
		me._rectangle_pular.appendChild(me._boto_pular);
		me._image_5.appendChild(me._rectangle_pular);
		me._container_intro.appendChild(me._image_5);
		me.divSkin.appendChild(me._container_intro);
		el=me._container_1=document.createElement('div');
		el.ggId="Container 1";
		el.ggDx=1;
		el.ggDy=-97;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) - 97px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._container_1.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._container_1.ggUpdatePosition=function (useTransition) {
		}
		el=me._rectangle_1=document.createElement('div');
		el.ggId="Rectangle 1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='height : 100%;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 100px;';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(10px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._rectangle_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._rectangle_1.ggUpdatePosition=function (useTransition) {
		}
		me._container_1.appendChild(me._rectangle_1);
		el=me._timer_img_1=document.createElement('div');
		el.ggTimestamp=skin.ggCurrentTime;
		el.ggLastIsActive=true;
		el.ggTimeout=500;
		el.ggId="Timer Img_1";
		el.ggDx=0;
		el.ggDy=-239;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_timer ";
		el.ggType='timer';
		hs ='';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((100px + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((20px + 0px) / 2) - 239px);';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._timer_img_1.ggIsActive=function() {
			return (me._timer_img_1.ggTimestamp + me._timer_img_1.ggTimeout) >= skin.ggCurrentTime;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._timer_img_1.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((me._timer_img_1.ggIsActive() == false))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._timer_img_1.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._timer_img_1.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._timer_img_1.style.transition='opacity 1000ms ease 0ms';
				if (me._timer_img_1.ggCurrentLogicStateAlpha == 0) {
					me._timer_img_1.style.visibility=me._timer_img_1.ggVisible?'inherit':'hidden';
					me._timer_img_1.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._timer_img_1.style.opacity == 0.0) { me._timer_img_1.style.visibility="hidden"; } }, 1005);
					me._timer_img_1.style.opacity=0;
				}
			}
		}
		me._timer_img_1.logicBlock_alpha();
		me._timer_img_1.ggCurrentLogicStateAlpha = -1;
		me._timer_img_1.ggUpdateConditionTimer=function () {
			me._timer_img_1.logicBlock_alpha();
		}
		me._timer_img_1.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_1=document.createElement('div');
		els=me._image_1__img=document.createElement('img');
		els.className='ggskin ggskin_image_1';
		hs=basePath + 'images/image_1.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 1";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : -878px;';
		hs+='height : 251px;';
		hs+='left : calc(50% - ((1920px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 1920px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_1.ggUpdatePosition=function (useTransition) {
		}
		me._timer_img_1.appendChild(me._image_1);
		me._container_1.appendChild(me._timer_img_1);
		el=me._timer_img_2=document.createElement('div');
		el.ggTimestamp=skin.ggCurrentTime;
		el.ggLastIsActive=true;
		el.ggTimeout=800;
		el.ggId="Timer img_2";
		el.ggDx=0;
		el.ggDy=-239;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_timer ";
		el.ggType='timer';
		hs ='';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((100px + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((20px + 0px) / 2) - 239px);';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._timer_img_2.ggIsActive=function() {
			return (me._timer_img_2.ggTimestamp + me._timer_img_2.ggTimeout) >= skin.ggCurrentTime;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._timer_img_2.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((me._timer_img_2.ggIsActive() == false))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._timer_img_2.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._timer_img_2.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._timer_img_2.style.transition='opacity 1000ms ease 0ms';
				if (me._timer_img_2.ggCurrentLogicStateAlpha == 0) {
					me._timer_img_2.style.visibility=me._timer_img_2.ggVisible?'inherit':'hidden';
					me._timer_img_2.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._timer_img_2.style.opacity == 0.0) { me._timer_img_2.style.visibility="hidden"; } }, 1005);
					me._timer_img_2.style.opacity=0;
				}
			}
		}
		me._timer_img_2.logicBlock_alpha();
		me._timer_img_2.ggCurrentLogicStateAlpha = -1;
		me._timer_img_2.ggUpdateConditionTimer=function () {
			me._timer_img_2.logicBlock_alpha();
		}
		me._timer_img_2.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_2=document.createElement('div');
		els=me._image_2__img=document.createElement('img');
		els.className='ggskin ggskin_image_2';
		hs=basePath + 'images/image_2.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 2";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : -698px;';
		hs+='height : 159px;';
		hs+='left : calc(50% - ((1920px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 1920px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_2.ggUpdatePosition=function (useTransition) {
		}
		me._timer_img_2.appendChild(me._image_2);
		me._container_1.appendChild(me._timer_img_2);
		el=me._timer_img_3=document.createElement('div');
		el.ggTimestamp=skin.ggCurrentTime;
		el.ggLastIsActive=true;
		el.ggTimeout=1100;
		el.ggId="Timer img_3";
		el.ggDx=0;
		el.ggDy=-239;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_timer ";
		el.ggType='timer';
		hs ='';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((100px + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((20px + 0px) / 2) - 239px);';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._timer_img_3.ggIsActive=function() {
			return (me._timer_img_3.ggTimestamp + me._timer_img_3.ggTimeout) >= skin.ggCurrentTime;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._timer_img_3.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((me._timer_img_3.ggIsActive() == false))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._timer_img_3.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._timer_img_3.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._timer_img_3.style.transition='opacity 1000ms ease 0ms';
				if (me._timer_img_3.ggCurrentLogicStateAlpha == 0) {
					me._timer_img_3.style.visibility=me._timer_img_3.ggVisible?'inherit':'hidden';
					me._timer_img_3.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._timer_img_3.style.opacity == 0.0) { me._timer_img_3.style.visibility="hidden"; } }, 1005);
					me._timer_img_3.style.opacity=0;
				}
			}
		}
		me._timer_img_3.logicBlock_alpha();
		me._timer_img_3.ggCurrentLogicStateAlpha = -1;
		me._timer_img_3.ggUpdateConditionTimer=function () {
			me._timer_img_3.logicBlock_alpha();
		}
		me._timer_img_3.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_3=document.createElement('div');
		els=me._image_3__img=document.createElement('img');
		els.className='ggskin ggskin_image_3';
		hs=basePath + 'images/image_3.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 3";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : -577px;';
		hs+='height : 162px;';
		hs+='left : calc(50% - ((1920px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 1920px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_3.ggUpdatePosition=function (useTransition) {
		}
		me._timer_img_3.appendChild(me._image_3);
		me._container_1.appendChild(me._timer_img_3);
		el=me._timer_img_4=document.createElement('div');
		el.ggTimestamp=skin.ggCurrentTime;
		el.ggLastIsActive=true;
		el.ggTimeout=1400;
		el.ggId="Timer img_4";
		el.ggDx=0;
		el.ggDy=-239;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_timer ";
		el.ggType='timer';
		hs ='';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((100px + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((20px + 0px) / 2) - 239px);';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._timer_img_4.ggIsActive=function() {
			return (me._timer_img_4.ggTimestamp + me._timer_img_4.ggTimeout) >= skin.ggCurrentTime;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._timer_img_4.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((me._timer_img_4.ggIsActive() == false))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._timer_img_4.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._timer_img_4.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._timer_img_4.style.transition='opacity 1000ms ease 0ms';
				if (me._timer_img_4.ggCurrentLogicStateAlpha == 0) {
					me._timer_img_4.style.visibility=me._timer_img_4.ggVisible?'inherit':'hidden';
					me._timer_img_4.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._timer_img_4.style.opacity == 0.0) { me._timer_img_4.style.visibility="hidden"; } }, 1005);
					me._timer_img_4.style.opacity=0;
				}
			}
		}
		me._timer_img_4.logicBlock_alpha();
		me._timer_img_4.ggCurrentLogicStateAlpha = -1;
		me._timer_img_4.ggUpdateConditionTimer=function () {
			me._timer_img_4.logicBlock_alpha();
		}
		me._timer_img_4.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_4=document.createElement('div');
		els=me._image_4__img=document.createElement('img');
		els.className='ggskin ggskin_image_4';
		hs=basePath + 'images/image_4.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 4";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : -472px;';
		hs+='height : 255px;';
		hs+='left : calc(50% - ((184px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 184px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_4.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_4.ggUpdatePosition=function (useTransition) {
		}
		me._timer_img_4.appendChild(me._image_4);
		me._container_1.appendChild(me._timer_img_4);
		el=me._timer_1=document.createElement('div');
		el.ggTimestamp=skin.ggCurrentTime;
		el.ggLastIsActive=true;
		el.ggTimeout=1800;
		el.ggId="Timer 1";
		el.ggDx=0;
		el.ggDy=-581;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_timer ";
		el.ggType='timer';
		hs ='';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((100px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((20px + 0px) / 2) - 581px);';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._timer_1.ggIsActive=function() {
			return (me._timer_1.ggTimestamp + me._timer_1.ggTimeout) >= skin.ggCurrentTime;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._timer_1.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((me._timer_1.ggIsActive() == false))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._timer_1.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._timer_1.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._timer_1.style.transition='left 1000ms ease-out 0ms, top 1000ms ease-out 0ms';
				if (me._timer_1.ggCurrentLogicStatePosition == 0) {
					me._timer_1.style.left = 'calc(50% - (100px / 2))';
					me._timer_1.style.top = 'calc(50% - (20px / 2) - (0px / 2) + -194px)';
				}
				else {
					me._timer_1.style.left='calc(50% - ((100px + 0px) / 2) + 0px)';
					me._timer_1.style.top='calc(50% - ((20px + 0px) / 2) - 581px)';
				}
			}
		}
		me._timer_1.logicBlock_position();
		me._timer_1.ggCurrentLogicStatePosition = -1;
		me._timer_1.ggUpdateConditionTimer=function () {
			me._timer_1.logicBlock_position();
		}
		me._timer_1.ggUpdatePosition=function (useTransition) {
		}
		el=me._svg_1=document.createElement('div');
		els=me._svg_1__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		me._svg_1__img.setAttribute('src',basePath + 'images/svg_1.svg');
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg 1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((289px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 289px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_1.ggUpdatePosition=function (useTransition) {
		}
		me._timer_1.appendChild(me._svg_1);
		me._container_1.appendChild(me._timer_1);
		me.divSkin.appendChild(me._container_1);
		el=me._timer_bt_conheca=document.createElement('div');
		el.ggTimestamp=skin.ggCurrentTime;
		el.ggLastIsActive=true;
		el.ggTimeout=2000;
		el.ggId="Timer_bt_conheca";
		el.ggDx=0;
		el.ggDy=216;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_timer ";
		el.ggType='timer';
		hs ='';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((100px + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((20px + 0px) / 2) + 216px);';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._timer_bt_conheca.ggIsActive=function() {
			return (me._timer_bt_conheca.ggTimestamp + me._timer_bt_conheca.ggTimeout) >= skin.ggCurrentTime;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._timer_bt_conheca.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((me._timer_bt_conheca.ggIsActive() == false))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._timer_bt_conheca.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._timer_bt_conheca.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._timer_bt_conheca.style.transition='opacity 1000ms ease 0ms';
				if (me._timer_bt_conheca.ggCurrentLogicStateAlpha == 0) {
					me._timer_bt_conheca.style.visibility=me._timer_bt_conheca.ggVisible?'inherit':'hidden';
					me._timer_bt_conheca.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._timer_bt_conheca.style.opacity == 0.0) { me._timer_bt_conheca.style.visibility="hidden"; } }, 1005);
					me._timer_bt_conheca.style.opacity=0;
				}
			}
		}
		me._timer_bt_conheca.logicBlock_alpha();
		me._timer_bt_conheca.ggCurrentLogicStateAlpha = -1;
		me._timer_bt_conheca.ggUpdateConditionTimer=function () {
			me._timer_bt_conheca.logicBlock_alpha();
		}
		me._timer_bt_conheca.ggUpdatePosition=function (useTransition) {
		}
		el=me._rectangle_2=document.createElement('div');
		el.ggId="Rectangle 2";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 99px;';
		hs+='height : 67px;';
		hs+='left : calc(50% - ((278px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((67px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 278px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._rectangle_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._rectangle_2.onclick=function (e) {
			if (player.transitionsDisabled) {
				me._container_1.style.transition='none';
			} else {
				me._container_1.style.transition='all 500ms ease 0ms';
			}
			me._container_1.style.opacity='0';
			me._container_1.style.visibility='hidden';
			if (player.transitionsDisabled) {
				me._rectangle_2.style.transition='none';
			} else {
				me._rectangle_2.style.transition='all 500ms step-end 0ms';
			}
			me._rectangle_2.style.opacity='0';
			me._rectangle_2.style.visibility='hidden';
				player.playSound("Loc_01","1");
			me._image_5.style.transition='none';
			me._image_5.style.visibility=(Number(me._image_5.style.opacity)>0||!me._image_5.style.opacity)?'inherit':'hidden';
			me._image_5.ggVisible=true;
		}
		me._rectangle_2.ggUpdatePosition=function (useTransition) {
		}
		el=me._boto=document.createElement('div');
		els=me._boto__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Bot\xe3o";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : rgba(0,71,43,1);';
		hs+='height : 72px;';
		hs+='left : calc(50% - ((244px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((72px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 244px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 12px;';
		hs+='font-weight: 600;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._boto.ggUpdateText=function() {
			var params = [];
			var hs = player._("Conhe\xe7a\nPARA\xcdSO DO TOCANTINS", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._boto.ggUpdateText();
		el.appendChild(els);
		me._boto.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._boto.ggUpdatePosition=function (useTransition) {
		}
		me._rectangle_2.appendChild(me._boto);
		me._timer_bt_conheca.appendChild(me._rectangle_2);
		me.divSkin.appendChild(me._timer_bt_conheca);
		el=me._videos=document.createElement('div');
		el.ggId="Videos";
		el.ggDx=0;
		el.ggDy=-1;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((281.25% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='visibility : inherit;';
		hs+='width : 281.25%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._videos.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._videos.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_av_alfredo_nasser=document.createElement('div');
		el.ggId="video_av_alfredo_nasser";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 591px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((591px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_av_alfredo_nasser.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_av_alfredo_nasser.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_av_alfredo_nasser.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_av_alfredo_nasser.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_av_alfredo_nasser.style.transition='transform 0s';
				if (me._video_av_alfredo_nasser.ggCurrentLogicStateScaling == 0) {
					me._video_av_alfredo_nasser.ggParameter.sx = 0.6;
					me._video_av_alfredo_nasser.ggParameter.sy = 0.6;
					me._video_av_alfredo_nasser.style.transform=parameterToTransform(me._video_av_alfredo_nasser.ggParameter);
					skin.updateSize(me._video_av_alfredo_nasser);
				}
				else {
					me._video_av_alfredo_nasser.ggParameter.sx = 1;
					me._video_av_alfredo_nasser.ggParameter.sy = 1;
					me._video_av_alfredo_nasser.style.transform=parameterToTransform(me._video_av_alfredo_nasser.ggParameter);
					skin.updateSize(me._video_av_alfredo_nasser);
				}
			}
		}
		me._video_av_alfredo_nasser.logicBlock_scaling();
		me._video_av_alfredo_nasser.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_alfredo_nasser=document.createElement('div');
		me._video_alfredo_nasser.seekbars = [];
			me._video_alfredo_nasser.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_alfredo_nasser.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_alfredo_nasser.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_alfredo_nasser.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_alfredo_nasser.hasChildNodes()) {
				me._video_alfredo_nasser.removeChild(me._video_alfredo_nasser.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_alfredo_nasser.ggVideoNotLoaded == false && me._video_alfredo_nasser.ggDeactivate && player.isPlaying('video_alfredo_nasser')) { me._video_alfredo_nasser.ggDeactivate(); }
				me._video_alfredo_nasser.ggVideoNotLoaded = true;
				return;
			}
			me._video_alfredo_nasser.ggVideoNotLoaded = false;
			me._video_alfredo_nasser__vid=document.createElement('iframe');
			me._video_alfredo_nasser__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_alfredo_nasser__vid.setAttribute('src', ggVideoUrl);
			me._video_alfredo_nasser__vid.setAttribute('width', '100%');
			me._video_alfredo_nasser__vid.setAttribute('height', '100%');
			me._video_alfredo_nasser__vid.setAttribute('allow', 'autoplay');
			me._video_alfredo_nasser__vid.setAttribute('allowfullscreen', 'true');
			me._video_alfredo_nasser__vid.setAttribute('style', 'border:none; ; ;');
			me._video_alfredo_nasser.appendChild(me._video_alfredo_nasser__vid);
			me._video_alfredo_nasser__vid.id = 'youtube-video';
			me._video_alfredo_nasser.ggYoutubeApiReady = function() {
				me._video_alfredo_nasser.ggApiPlayerType = 'youtube';
				me._video_alfredo_nasser.ggApiPlayerReady = false;
				me._video_alfredo_nasser.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_alfredo_nasser.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_alfredo_nasser.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_alfredo_nasser.ggMediaEnded) {
								me._video_alfredo_nasser.ggMediaEnded();
							}
							if (event.data == 1 && me._video_alfredo_nasser.ggActivate) {
								me._video_alfredo_nasser.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_alfredo_nasser.ggDeactivate) {
								me._video_alfredo_nasser.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_alfredo_nasser' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_alfredo_nasser.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_alfredo_nasser.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_alfredo_nasser.ggApiPlayer.isMuted()) skin._video_alfredo_nasser.ggApiPlayer.unMute(); else skin._video_alfredo_nasser.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_alfredo_nasser' || args.id == '_main') {
						if (args.type == 'set') skin._video_alfredo_nasser.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_alfredo_nasser.ggApiPlayer.setVolume(skin._video_alfredo_nasser.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_alfredo_nasser.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_alfredo_nasser.ggYoutubeApiReady();}
		}
		el.ggId="Video_alfredo_nasser";
		el.ggDx=-2;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.2468% + 0px) / 2) - 2px);';
		hs+='position : absolute;';
		hs+='top : -28px;';
		hs+='visibility : inherit;';
		hs+='width : 92.2468%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_alfredo_nasser.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_alfredo_nasser.ggUpdatePosition=function (useTransition) {
		}
		me._video_av_alfredo_nasser.appendChild(me._video_alfredo_nasser);
		el=me._svg_alfredo=document.createElement('div');
		els=me._svg_alfredo__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_alfredo__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _alfredo";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_alfredo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_alfredo.onclick=function (e) {
			me._video_av_alfredo_nasser.style.transition='none';
			me._video_av_alfredo_nasser.style.visibility='hidden';
			me._video_av_alfredo_nasser.ggVisible=false;
			if (me._video_alfredo_nasser.ggApiPlayer) {
				if (me._video_alfredo_nasser.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_alfredo_nasser.ggApiPlayer.pauseVideo();
						me._video_alfredo_nasser.ggApiPlayer.seekTo(0);
					};
					if (me._video_alfredo_nasser.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_alfredo_nasser.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_alfredo_nasser.ggApiPlayerType == 'vimeo') {
					me._video_alfredo_nasser.ggApiPlayer.pause();
					me._video_alfredo_nasser.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_alfredo_nasser");
			}
		}
		me._svg_alfredo.ggUpdatePosition=function (useTransition) {
		}
		me._video_av_alfredo_nasser.appendChild(me._svg_alfredo);
		me._videos.appendChild(me._video_av_alfredo_nasser);
		el=me._video_av_inglaterra=document.createElement('div');
		el.ggId="video_av_inglaterra";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 591px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((591px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_av_inglaterra.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_av_inglaterra.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_av_inglaterra.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_av_inglaterra.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_av_inglaterra.style.transition='transform 0s';
				if (me._video_av_inglaterra.ggCurrentLogicStateScaling == 0) {
					me._video_av_inglaterra.ggParameter.sx = 0.6;
					me._video_av_inglaterra.ggParameter.sy = 0.6;
					me._video_av_inglaterra.style.transform=parameterToTransform(me._video_av_inglaterra.ggParameter);
					skin.updateSize(me._video_av_inglaterra);
				}
				else {
					me._video_av_inglaterra.ggParameter.sx = 1;
					me._video_av_inglaterra.ggParameter.sy = 1;
					me._video_av_inglaterra.style.transform=parameterToTransform(me._video_av_inglaterra.ggParameter);
					skin.updateSize(me._video_av_inglaterra);
				}
			}
		}
		me._video_av_inglaterra.logicBlock_scaling();
		me._video_av_inglaterra.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_inglaterra=document.createElement('div');
		me._video_inglaterra.seekbars = [];
			me._video_inglaterra.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_inglaterra.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_inglaterra.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_inglaterra.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_inglaterra.hasChildNodes()) {
				me._video_inglaterra.removeChild(me._video_inglaterra.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_inglaterra.ggVideoNotLoaded == false && me._video_inglaterra.ggDeactivate && player.isPlaying('video_inglaterra')) { me._video_inglaterra.ggDeactivate(); }
				me._video_inglaterra.ggVideoNotLoaded = true;
				return;
			}
			me._video_inglaterra.ggVideoNotLoaded = false;
			me._video_inglaterra__vid=document.createElement('iframe');
			me._video_inglaterra__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_inglaterra__vid.setAttribute('src', ggVideoUrl);
			me._video_inglaterra__vid.setAttribute('width', '100%');
			me._video_inglaterra__vid.setAttribute('height', '100%');
			me._video_inglaterra__vid.setAttribute('allow', 'autoplay');
			me._video_inglaterra__vid.setAttribute('allowfullscreen', 'true');
			me._video_inglaterra__vid.setAttribute('style', 'border:none; ; ;');
			me._video_inglaterra.appendChild(me._video_inglaterra__vid);
			me._video_inglaterra__vid.id = 'youtube-video';
			me._video_inglaterra.ggYoutubeApiReady = function() {
				me._video_inglaterra.ggApiPlayerType = 'youtube';
				me._video_inglaterra.ggApiPlayerReady = false;
				me._video_inglaterra.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_inglaterra.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_inglaterra.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_inglaterra.ggMediaEnded) {
								me._video_inglaterra.ggMediaEnded();
							}
							if (event.data == 1 && me._video_inglaterra.ggActivate) {
								me._video_inglaterra.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_inglaterra.ggDeactivate) {
								me._video_inglaterra.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_inglaterra' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_inglaterra.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_inglaterra.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_inglaterra.ggApiPlayer.isMuted()) skin._video_inglaterra.ggApiPlayer.unMute(); else skin._video_inglaterra.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_inglaterra' || args.id == '_main') {
						if (args.type == 'set') skin._video_inglaterra.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_inglaterra.ggApiPlayer.setVolume(skin._video_inglaterra.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_inglaterra.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_inglaterra.ggYoutubeApiReady();}
		}
		el.ggId="Video_inglaterra";
		el.ggDx=-3;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) - 3px);';
		hs+='position : absolute;';
		hs+='top : -29px;';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_inglaterra.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_inglaterra.ggUpdatePosition=function (useTransition) {
		}
		me._video_av_inglaterra.appendChild(me._video_inglaterra);
		el=me._svg_inglaterra=document.createElement('div');
		els=me._svg_inglaterra__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_inglaterra__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _inglaterra";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_inglaterra.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_inglaterra.onclick=function (e) {
			me._video_av_inglaterra.style.transition='none';
			me._video_av_inglaterra.style.visibility='hidden';
			me._video_av_inglaterra.ggVisible=false;
			if (me._video_inglaterra.ggApiPlayer) {
				if (me._video_inglaterra.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_inglaterra.ggApiPlayer.pauseVideo();
						me._video_inglaterra.ggApiPlayer.seekTo(0);
					};
					if (me._video_inglaterra.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_inglaterra.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_inglaterra.ggApiPlayerType == 'vimeo') {
					me._video_inglaterra.ggApiPlayer.pause();
					me._video_inglaterra.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_inglaterra");
			}
		}
		me._svg_inglaterra.ggUpdatePosition=function (useTransition) {
		}
		me._video_av_inglaterra.appendChild(me._svg_inglaterra);
		me._videos.appendChild(me._video_av_inglaterra);
		el=me._video_av_jose_alencar=document.createElement('div');
		el.ggId="video_av_jose_alencar";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 591px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((591px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_av_jose_alencar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_av_jose_alencar.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_av_jose_alencar.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_av_jose_alencar.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_av_jose_alencar.style.transition='transform 0s';
				if (me._video_av_jose_alencar.ggCurrentLogicStateScaling == 0) {
					me._video_av_jose_alencar.ggParameter.sx = 0.6;
					me._video_av_jose_alencar.ggParameter.sy = 0.6;
					me._video_av_jose_alencar.style.transform=parameterToTransform(me._video_av_jose_alencar.ggParameter);
					skin.updateSize(me._video_av_jose_alencar);
				}
				else {
					me._video_av_jose_alencar.ggParameter.sx = 1;
					me._video_av_jose_alencar.ggParameter.sy = 1;
					me._video_av_jose_alencar.style.transform=parameterToTransform(me._video_av_jose_alencar.ggParameter);
					skin.updateSize(me._video_av_jose_alencar);
				}
			}
		}
		me._video_av_jose_alencar.logicBlock_scaling();
		me._video_av_jose_alencar.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_jose_alencar=document.createElement('div');
		me._video_jose_alencar.seekbars = [];
			me._video_jose_alencar.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_jose_alencar.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_jose_alencar.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_jose_alencar.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_jose_alencar.hasChildNodes()) {
				me._video_jose_alencar.removeChild(me._video_jose_alencar.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_jose_alencar.ggVideoNotLoaded == false && me._video_jose_alencar.ggDeactivate && player.isPlaying('video_jose_alencar')) { me._video_jose_alencar.ggDeactivate(); }
				me._video_jose_alencar.ggVideoNotLoaded = true;
				return;
			}
			me._video_jose_alencar.ggVideoNotLoaded = false;
			me._video_jose_alencar__vid=document.createElement('iframe');
			me._video_jose_alencar__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_jose_alencar__vid.setAttribute('src', ggVideoUrl);
			me._video_jose_alencar__vid.setAttribute('width', '100%');
			me._video_jose_alencar__vid.setAttribute('height', '100%');
			me._video_jose_alencar__vid.setAttribute('allow', 'autoplay');
			me._video_jose_alencar__vid.setAttribute('allowfullscreen', 'true');
			me._video_jose_alencar__vid.setAttribute('style', 'border:none; ; ;');
			me._video_jose_alencar.appendChild(me._video_jose_alencar__vid);
			me._video_jose_alencar__vid.id = 'youtube-video';
			me._video_jose_alencar.ggYoutubeApiReady = function() {
				me._video_jose_alencar.ggApiPlayerType = 'youtube';
				me._video_jose_alencar.ggApiPlayerReady = false;
				me._video_jose_alencar.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_jose_alencar.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_jose_alencar.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_jose_alencar.ggMediaEnded) {
								me._video_jose_alencar.ggMediaEnded();
							}
							if (event.data == 1 && me._video_jose_alencar.ggActivate) {
								me._video_jose_alencar.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_jose_alencar.ggDeactivate) {
								me._video_jose_alencar.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_jose_alencar' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_jose_alencar.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_jose_alencar.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_jose_alencar.ggApiPlayer.isMuted()) skin._video_jose_alencar.ggApiPlayer.unMute(); else skin._video_jose_alencar.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_jose_alencar' || args.id == '_main') {
						if (args.type == 'set') skin._video_jose_alencar.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_jose_alencar.ggApiPlayer.setVolume(skin._video_jose_alencar.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_jose_alencar.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_jose_alencar.ggYoutubeApiReady();}
		}
		el.ggId="Video_jose_alencar";
		el.ggDx=-3;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) - 3px);';
		hs+='position : absolute;';
		hs+='top : -29px;';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_jose_alencar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_jose_alencar.ggUpdatePosition=function (useTransition) {
		}
		me._video_av_jose_alencar.appendChild(me._video_jose_alencar);
		el=me._svg_jose_alencar=document.createElement('div');
		els=me._svg_jose_alencar__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_jose_alencar__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _jose_alencar";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_jose_alencar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_jose_alencar.onclick=function (e) {
			me._video_av_jose_alencar.style.transition='none';
			me._video_av_jose_alencar.style.visibility='hidden';
			me._video_av_jose_alencar.ggVisible=false;
			if (me._video_jose_alencar.ggApiPlayer) {
				if (me._video_jose_alencar.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_jose_alencar.ggApiPlayer.pauseVideo();
						me._video_jose_alencar.ggApiPlayer.seekTo(0);
					};
					if (me._video_jose_alencar.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_jose_alencar.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_jose_alencar.ggApiPlayerType == 'vimeo') {
					me._video_jose_alencar.ggApiPlayer.pause();
					me._video_jose_alencar.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_jose_alencar");
			}
		}
		me._svg_jose_alencar.ggUpdatePosition=function (useTransition) {
		}
		me._video_av_jose_alencar.appendChild(me._svg_jose_alencar);
		me._videos.appendChild(me._video_av_jose_alencar);
		el=me._video_av_paraiso=document.createElement('div');
		el.ggId="video_av_paraiso";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 591px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((591px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_av_paraiso.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_av_paraiso.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_av_paraiso.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_av_paraiso.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_av_paraiso.style.transition='transform 0s';
				if (me._video_av_paraiso.ggCurrentLogicStateScaling == 0) {
					me._video_av_paraiso.ggParameter.sx = 0.6;
					me._video_av_paraiso.ggParameter.sy = 0.6;
					me._video_av_paraiso.style.transform=parameterToTransform(me._video_av_paraiso.ggParameter);
					skin.updateSize(me._video_av_paraiso);
				}
				else {
					me._video_av_paraiso.ggParameter.sx = 1;
					me._video_av_paraiso.ggParameter.sy = 1;
					me._video_av_paraiso.style.transform=parameterToTransform(me._video_av_paraiso.ggParameter);
					skin.updateSize(me._video_av_paraiso);
				}
			}
		}
		me._video_av_paraiso.logicBlock_scaling();
		me._video_av_paraiso.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_paraiso=document.createElement('div');
		me._video_paraiso.seekbars = [];
			me._video_paraiso.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_paraiso.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_paraiso.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_paraiso.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_paraiso.hasChildNodes()) {
				me._video_paraiso.removeChild(me._video_paraiso.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_paraiso.ggVideoNotLoaded == false && me._video_paraiso.ggDeactivate && player.isPlaying('video_paraiso')) { me._video_paraiso.ggDeactivate(); }
				me._video_paraiso.ggVideoNotLoaded = true;
				return;
			}
			me._video_paraiso.ggVideoNotLoaded = false;
			me._video_paraiso__vid=document.createElement('iframe');
			me._video_paraiso__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_paraiso__vid.setAttribute('src', ggVideoUrl);
			me._video_paraiso__vid.setAttribute('width', '100%');
			me._video_paraiso__vid.setAttribute('height', '100%');
			me._video_paraiso__vid.setAttribute('allow', 'autoplay');
			me._video_paraiso__vid.setAttribute('allowfullscreen', 'true');
			me._video_paraiso__vid.setAttribute('style', 'border:none; ; ;');
			me._video_paraiso.appendChild(me._video_paraiso__vid);
			me._video_paraiso__vid.id = 'youtube-video';
			me._video_paraiso.ggYoutubeApiReady = function() {
				me._video_paraiso.ggApiPlayerType = 'youtube';
				me._video_paraiso.ggApiPlayerReady = false;
				me._video_paraiso.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_paraiso.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_paraiso.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_paraiso.ggMediaEnded) {
								me._video_paraiso.ggMediaEnded();
							}
							if (event.data == 1 && me._video_paraiso.ggActivate) {
								me._video_paraiso.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_paraiso.ggDeactivate) {
								me._video_paraiso.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_paraiso' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_paraiso.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_paraiso.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_paraiso.ggApiPlayer.isMuted()) skin._video_paraiso.ggApiPlayer.unMute(); else skin._video_paraiso.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_paraiso' || args.id == '_main') {
						if (args.type == 'set') skin._video_paraiso.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_paraiso.ggApiPlayer.setVolume(skin._video_paraiso.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_paraiso.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_paraiso.ggYoutubeApiReady();}
		}
		el.ggId="Video_paraiso";
		el.ggDx=-3;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) - 3px);';
		hs+='position : absolute;';
		hs+='top : -29px;';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_paraiso.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_paraiso.ggUpdatePosition=function (useTransition) {
		}
		me._video_av_paraiso.appendChild(me._video_paraiso);
		el=me._svg_paraiso=document.createElement('div');
		els=me._svg_paraiso__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_paraiso__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _paraiso";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_paraiso.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_paraiso.onclick=function (e) {
			me._video_av_paraiso.style.transition='none';
			me._video_av_paraiso.style.visibility='hidden';
			me._video_av_paraiso.ggVisible=false;
			if (me._video_paraiso.ggApiPlayer) {
				if (me._video_paraiso.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_paraiso.ggApiPlayer.pauseVideo();
						me._video_paraiso.ggApiPlayer.seekTo(0);
					};
					if (me._video_paraiso.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_paraiso.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_paraiso.ggApiPlayerType == 'vimeo') {
					me._video_paraiso.ggApiPlayer.pause();
					me._video_paraiso.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_paraiso");
			}
		}
		me._svg_paraiso.ggUpdatePosition=function (useTransition) {
		}
		me._video_av_paraiso.appendChild(me._svg_paraiso);
		me._videos.appendChild(me._video_av_paraiso);
		el=me._video_rec_centro_de_convencoes=document.createElement('div');
		el.ggId="video_rec_centro_de_convencoes";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 591px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((591px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_centro_de_convencoes.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_centro_de_convencoes.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_centro_de_convencoes.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_centro_de_convencoes.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_centro_de_convencoes.style.transition='transform 0s';
				if (me._video_rec_centro_de_convencoes.ggCurrentLogicStateScaling == 0) {
					me._video_rec_centro_de_convencoes.ggParameter.sx = 0.6;
					me._video_rec_centro_de_convencoes.ggParameter.sy = 0.6;
					me._video_rec_centro_de_convencoes.style.transform=parameterToTransform(me._video_rec_centro_de_convencoes.ggParameter);
					skin.updateSize(me._video_rec_centro_de_convencoes);
				}
				else {
					me._video_rec_centro_de_convencoes.ggParameter.sx = 1;
					me._video_rec_centro_de_convencoes.ggParameter.sy = 1;
					me._video_rec_centro_de_convencoes.style.transform=parameterToTransform(me._video_rec_centro_de_convencoes.ggParameter);
					skin.updateSize(me._video_rec_centro_de_convencoes);
				}
			}
		}
		me._video_rec_centro_de_convencoes.logicBlock_scaling();
		me._video_rec_centro_de_convencoes.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_centro_de_convencoes=document.createElement('div');
		me._video_centro_de_convencoes.seekbars = [];
			me._video_centro_de_convencoes.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_centro_de_convencoes.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_centro_de_convencoes.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_centro_de_convencoes.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_centro_de_convencoes.hasChildNodes()) {
				me._video_centro_de_convencoes.removeChild(me._video_centro_de_convencoes.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_centro_de_convencoes.ggVideoNotLoaded == false && me._video_centro_de_convencoes.ggDeactivate && player.isPlaying('video_centro_de_convencoes')) { me._video_centro_de_convencoes.ggDeactivate(); }
				me._video_centro_de_convencoes.ggVideoNotLoaded = true;
				return;
			}
			me._video_centro_de_convencoes.ggVideoNotLoaded = false;
			me._video_centro_de_convencoes__vid=document.createElement('iframe');
			me._video_centro_de_convencoes__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_centro_de_convencoes__vid.setAttribute('src', ggVideoUrl);
			me._video_centro_de_convencoes__vid.setAttribute('width', '100%');
			me._video_centro_de_convencoes__vid.setAttribute('height', '100%');
			me._video_centro_de_convencoes__vid.setAttribute('allow', 'autoplay');
			me._video_centro_de_convencoes__vid.setAttribute('allowfullscreen', 'true');
			me._video_centro_de_convencoes__vid.setAttribute('style', 'border:none; ; ;');
			me._video_centro_de_convencoes.appendChild(me._video_centro_de_convencoes__vid);
			me._video_centro_de_convencoes__vid.id = 'youtube-video';
			me._video_centro_de_convencoes.ggYoutubeApiReady = function() {
				me._video_centro_de_convencoes.ggApiPlayerType = 'youtube';
				me._video_centro_de_convencoes.ggApiPlayerReady = false;
				me._video_centro_de_convencoes.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_centro_de_convencoes.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_centro_de_convencoes.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_centro_de_convencoes.ggMediaEnded) {
								me._video_centro_de_convencoes.ggMediaEnded();
							}
							if (event.data == 1 && me._video_centro_de_convencoes.ggActivate) {
								me._video_centro_de_convencoes.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_centro_de_convencoes.ggDeactivate) {
								me._video_centro_de_convencoes.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_centro_de_convencoes' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_centro_de_convencoes.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_centro_de_convencoes.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_centro_de_convencoes.ggApiPlayer.isMuted()) skin._video_centro_de_convencoes.ggApiPlayer.unMute(); else skin._video_centro_de_convencoes.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_centro_de_convencoes' || args.id == '_main') {
						if (args.type == 'set') skin._video_centro_de_convencoes.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_centro_de_convencoes.ggApiPlayer.setVolume(skin._video_centro_de_convencoes.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_centro_de_convencoes.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_centro_de_convencoes.ggYoutubeApiReady();}
		}
		el.ggId="Video_centro_de_convencoes";
		el.ggDx=-3;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) - 3px);';
		hs+='position : absolute;';
		hs+='top : -29px;';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_centro_de_convencoes.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_centro_de_convencoes.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_centro_de_convencoes.appendChild(me._video_centro_de_convencoes);
		el=me._svg_ht_video_centro_de_convencoes=document.createElement('div');
		els=me._svg_ht_video_centro_de_convencoes__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_ht_video_centro_de_convencoes__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _ht_video_centro_de_convencoes";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_ht_video_centro_de_convencoes.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_ht_video_centro_de_convencoes.onclick=function (e) {
			me._video_rec_centro_de_convencoes.style.transition='none';
			me._video_rec_centro_de_convencoes.style.visibility='hidden';
			me._video_rec_centro_de_convencoes.ggVisible=false;
			if (me._video_centro_de_convencoes.ggApiPlayer) {
				if (me._video_centro_de_convencoes.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_centro_de_convencoes.ggApiPlayer.pauseVideo();
						me._video_centro_de_convencoes.ggApiPlayer.seekTo(0);
					};
					if (me._video_centro_de_convencoes.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_centro_de_convencoes.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_centro_de_convencoes.ggApiPlayerType == 'vimeo') {
					me._video_centro_de_convencoes.ggApiPlayer.pause();
					me._video_centro_de_convencoes.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_centro_de_convencoes");
			}
		}
		me._svg_ht_video_centro_de_convencoes.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_centro_de_convencoes.appendChild(me._svg_ht_video_centro_de_convencoes);
		me._videos.appendChild(me._video_rec_centro_de_convencoes);
		el=me._video_rec_distrito_santa_luzia=document.createElement('div');
		el.ggId="video_rec_Distrito Santa Luzia";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 591px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((591px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_distrito_santa_luzia.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_distrito_santa_luzia.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_distrito_santa_luzia.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_distrito_santa_luzia.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_distrito_santa_luzia.style.transition='transform 0s';
				if (me._video_rec_distrito_santa_luzia.ggCurrentLogicStateScaling == 0) {
					me._video_rec_distrito_santa_luzia.ggParameter.sx = 0.6;
					me._video_rec_distrito_santa_luzia.ggParameter.sy = 0.6;
					me._video_rec_distrito_santa_luzia.style.transform=parameterToTransform(me._video_rec_distrito_santa_luzia.ggParameter);
					skin.updateSize(me._video_rec_distrito_santa_luzia);
				}
				else {
					me._video_rec_distrito_santa_luzia.ggParameter.sx = 1;
					me._video_rec_distrito_santa_luzia.ggParameter.sy = 1;
					me._video_rec_distrito_santa_luzia.style.transform=parameterToTransform(me._video_rec_distrito_santa_luzia.ggParameter);
					skin.updateSize(me._video_rec_distrito_santa_luzia);
				}
			}
		}
		me._video_rec_distrito_santa_luzia.logicBlock_scaling();
		me._video_rec_distrito_santa_luzia.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_distrito_santa_luzia=document.createElement('div');
		me._video_distrito_santa_luzia.seekbars = [];
			me._video_distrito_santa_luzia.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_distrito_santa_luzia.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_distrito_santa_luzia.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_distrito_santa_luzia.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_distrito_santa_luzia.hasChildNodes()) {
				me._video_distrito_santa_luzia.removeChild(me._video_distrito_santa_luzia.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_distrito_santa_luzia.ggVideoNotLoaded == false && me._video_distrito_santa_luzia.ggDeactivate && player.isPlaying('video_distrito_santa_luzia')) { me._video_distrito_santa_luzia.ggDeactivate(); }
				me._video_distrito_santa_luzia.ggVideoNotLoaded = true;
				return;
			}
			me._video_distrito_santa_luzia.ggVideoNotLoaded = false;
			me._video_distrito_santa_luzia__vid=document.createElement('iframe');
			me._video_distrito_santa_luzia__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_distrito_santa_luzia__vid.setAttribute('src', ggVideoUrl);
			me._video_distrito_santa_luzia__vid.setAttribute('width', '100%');
			me._video_distrito_santa_luzia__vid.setAttribute('height', '100%');
			me._video_distrito_santa_luzia__vid.setAttribute('allow', 'autoplay');
			me._video_distrito_santa_luzia__vid.setAttribute('allowfullscreen', 'true');
			me._video_distrito_santa_luzia__vid.setAttribute('style', 'border:none; ; ;');
			me._video_distrito_santa_luzia.appendChild(me._video_distrito_santa_luzia__vid);
			me._video_distrito_santa_luzia__vid.id = 'youtube-video';
			me._video_distrito_santa_luzia.ggYoutubeApiReady = function() {
				me._video_distrito_santa_luzia.ggApiPlayerType = 'youtube';
				me._video_distrito_santa_luzia.ggApiPlayerReady = false;
				me._video_distrito_santa_luzia.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_distrito_santa_luzia.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_distrito_santa_luzia.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_distrito_santa_luzia.ggMediaEnded) {
								me._video_distrito_santa_luzia.ggMediaEnded();
							}
							if (event.data == 1 && me._video_distrito_santa_luzia.ggActivate) {
								me._video_distrito_santa_luzia.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_distrito_santa_luzia.ggDeactivate) {
								me._video_distrito_santa_luzia.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_Distrito Santa Luzia' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_distrito_santa_luzia.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_distrito_santa_luzia.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_distrito_santa_luzia.ggApiPlayer.isMuted()) skin._video_distrito_santa_luzia.ggApiPlayer.unMute(); else skin._video_distrito_santa_luzia.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_Distrito Santa Luzia' || args.id == '_main') {
						if (args.type == 'set') skin._video_distrito_santa_luzia.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_distrito_santa_luzia.ggApiPlayer.setVolume(skin._video_distrito_santa_luzia.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_distrito_santa_luzia.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_distrito_santa_luzia.ggYoutubeApiReady();}
		}
		el.ggId="Video_Distrito Santa Luzia";
		el.ggDx=-3;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) - 3px);';
		hs+='position : absolute;';
		hs+='top : -29px;';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_distrito_santa_luzia.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_distrito_santa_luzia.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_distrito_santa_luzia.appendChild(me._video_distrito_santa_luzia);
		el=me._svg_distrito_santa_luzia=document.createElement('div');
		els=me._svg_distrito_santa_luzia__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_distrito_santa_luzia__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _Distrito Santa Luzia";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_distrito_santa_luzia.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_distrito_santa_luzia.onclick=function (e) {
			me._video_rec_distrito_santa_luzia.style.transition='none';
			me._video_rec_distrito_santa_luzia.style.visibility='hidden';
			me._video_rec_distrito_santa_luzia.ggVisible=false;
			if (me._video_distrito_santa_luzia.ggApiPlayer) {
				if (me._video_distrito_santa_luzia.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_distrito_santa_luzia.ggApiPlayer.pauseVideo();
						me._video_distrito_santa_luzia.ggApiPlayer.seekTo(0);
					};
					if (me._video_distrito_santa_luzia.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_distrito_santa_luzia.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_distrito_santa_luzia.ggApiPlayerType == 'vimeo') {
					me._video_distrito_santa_luzia.ggApiPlayer.pause();
					me._video_distrito_santa_luzia.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_Distrito Santa Luzia");
			}
		}
		me._svg_distrito_santa_luzia.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_distrito_santa_luzia.appendChild(me._svg_distrito_santa_luzia);
		me._videos.appendChild(me._video_rec_distrito_santa_luzia);
		el=me._video_rec_escola=document.createElement('div');
		el.ggId="video_rec_escola";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 591px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((591px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_escola.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_escola.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_escola.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_escola.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_escola.style.transition='transform 0s';
				if (me._video_rec_escola.ggCurrentLogicStateScaling == 0) {
					me._video_rec_escola.ggParameter.sx = 0.6;
					me._video_rec_escola.ggParameter.sy = 0.6;
					me._video_rec_escola.style.transform=parameterToTransform(me._video_rec_escola.ggParameter);
					skin.updateSize(me._video_rec_escola);
				}
				else {
					me._video_rec_escola.ggParameter.sx = 1;
					me._video_rec_escola.ggParameter.sy = 1;
					me._video_rec_escola.style.transform=parameterToTransform(me._video_rec_escola.ggParameter);
					skin.updateSize(me._video_rec_escola);
				}
			}
		}
		me._video_rec_escola.logicBlock_scaling();
		me._video_rec_escola.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_escola=document.createElement('div');
		me._video_escola.seekbars = [];
			me._video_escola.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_escola.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_escola.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_escola.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_escola.hasChildNodes()) {
				me._video_escola.removeChild(me._video_escola.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_escola.ggVideoNotLoaded == false && me._video_escola.ggDeactivate && player.isPlaying('video_escola')) { me._video_escola.ggDeactivate(); }
				me._video_escola.ggVideoNotLoaded = true;
				return;
			}
			me._video_escola.ggVideoNotLoaded = false;
			me._video_escola__vid=document.createElement('iframe');
			me._video_escola__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_escola__vid.setAttribute('src', ggVideoUrl);
			me._video_escola__vid.setAttribute('width', '100%');
			me._video_escola__vid.setAttribute('height', '100%');
			me._video_escola__vid.setAttribute('allow', 'autoplay');
			me._video_escola__vid.setAttribute('allowfullscreen', 'true');
			me._video_escola__vid.setAttribute('style', 'border:none; ; ;');
			me._video_escola.appendChild(me._video_escola__vid);
			me._video_escola__vid.id = 'youtube-video';
			me._video_escola.ggYoutubeApiReady = function() {
				me._video_escola.ggApiPlayerType = 'youtube';
				me._video_escola.ggApiPlayerReady = false;
				me._video_escola.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_escola.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_escola.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_escola.ggMediaEnded) {
								me._video_escola.ggMediaEnded();
							}
							if (event.data == 1 && me._video_escola.ggActivate) {
								me._video_escola.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_escola.ggDeactivate) {
								me._video_escola.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_escola' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_escola.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_escola.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_escola.ggApiPlayer.isMuted()) skin._video_escola.ggApiPlayer.unMute(); else skin._video_escola.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_escola' || args.id == '_main') {
						if (args.type == 'set') skin._video_escola.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_escola.ggApiPlayer.setVolume(skin._video_escola.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_escola.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_escola.ggYoutubeApiReady();}
		}
		el.ggId="Video_escola";
		el.ggDx=-3;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) - 3px);';
		hs+='position : absolute;';
		hs+='top : -29px;';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_escola.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_escola.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_escola.appendChild(me._video_escola);
		el=me._svg_estadio=document.createElement('div');
		els=me._svg_estadio__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_estadio__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _estadio";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_estadio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_estadio.onclick=function (e) {
			me._video_rec_escola.style.transition='none';
			me._video_rec_escola.style.visibility='hidden';
			me._video_rec_escola.ggVisible=false;
			if (me._video_escola.ggApiPlayer) {
				if (me._video_escola.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_escola.ggApiPlayer.pauseVideo();
						me._video_escola.ggApiPlayer.seekTo(0);
					};
					if (me._video_escola.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_escola.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_escola.ggApiPlayerType == 'vimeo') {
					me._video_escola.ggApiPlayer.pause();
					me._video_escola.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_escola");
			}
		}
		me._svg_estadio.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_escola.appendChild(me._svg_estadio);
		me._videos.appendChild(me._video_rec_escola);
		el=me._video_rec_estadio=document.createElement('div');
		el.ggId="video_rec_estadio";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_estadio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_estadio.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_estadio.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_estadio.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_estadio.style.transition='transform 0s';
				if (me._video_rec_estadio.ggCurrentLogicStateScaling == 0) {
					me._video_rec_estadio.ggParameter.sx = 0.6;
					me._video_rec_estadio.ggParameter.sy = 0.6;
					me._video_rec_estadio.style.transform=parameterToTransform(me._video_rec_estadio.ggParameter);
					skin.updateSize(me._video_rec_estadio);
				}
				else {
					me._video_rec_estadio.ggParameter.sx = 1;
					me._video_rec_estadio.ggParameter.sy = 1;
					me._video_rec_estadio.style.transform=parameterToTransform(me._video_rec_estadio.ggParameter);
					skin.updateSize(me._video_rec_estadio);
				}
			}
		}
		me._video_rec_estadio.logicBlock_scaling();
		me._video_rec_estadio.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_estadio=document.createElement('div');
		me._video_estadio.seekbars = [];
			me._video_estadio.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_estadio.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_estadio.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_estadio.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_estadio.hasChildNodes()) {
				me._video_estadio.removeChild(me._video_estadio.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_estadio.ggVideoNotLoaded == false && me._video_estadio.ggDeactivate && player.isPlaying('video_estadio')) { me._video_estadio.ggDeactivate(); }
				me._video_estadio.ggVideoNotLoaded = true;
				return;
			}
			me._video_estadio.ggVideoNotLoaded = false;
			me._video_estadio__vid=document.createElement('iframe');
			me._video_estadio__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_estadio__vid.setAttribute('src', ggVideoUrl);
			me._video_estadio__vid.setAttribute('width', '100%');
			me._video_estadio__vid.setAttribute('height', '100%');
			me._video_estadio__vid.setAttribute('allow', 'autoplay');
			me._video_estadio__vid.setAttribute('allowfullscreen', 'true');
			me._video_estadio__vid.setAttribute('style', 'border:none; ; ;');
			me._video_estadio.appendChild(me._video_estadio__vid);
			me._video_estadio__vid.id = 'youtube-video';
			me._video_estadio.ggYoutubeApiReady = function() {
				me._video_estadio.ggApiPlayerType = 'youtube';
				me._video_estadio.ggApiPlayerReady = false;
				me._video_estadio.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_estadio.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_estadio.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_estadio.ggMediaEnded) {
								me._video_estadio.ggMediaEnded();
							}
							if (event.data == 1 && me._video_estadio.ggActivate) {
								me._video_estadio.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_estadio.ggDeactivate) {
								me._video_estadio.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_estadio' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_estadio.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_estadio.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_estadio.ggApiPlayer.isMuted()) skin._video_estadio.ggApiPlayer.unMute(); else skin._video_estadio.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_estadio' || args.id == '_main') {
						if (args.type == 'set') skin._video_estadio.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_estadio.ggApiPlayer.setVolume(skin._video_estadio.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_estadio.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_estadio.ggYoutubeApiReady();}
		}
		el.ggId="Video_estadio";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_estadio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_estadio.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_estadio.appendChild(me._video_estadio);
		el=me._svg_estadio_1=document.createElement('div');
		els=me._svg_estadio_1__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_estadio_1__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _estadio_1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_estadio_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_estadio_1.onclick=function (e) {
			me._video_rec_estadio.style.transition='none';
			me._video_rec_estadio.style.visibility='hidden';
			me._video_rec_estadio.ggVisible=false;
			if (me._video_estadio.ggApiPlayer) {
				if (me._video_estadio.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_estadio.ggApiPlayer.pauseVideo();
						me._video_estadio.ggApiPlayer.seekTo(0);
					};
					if (me._video_estadio.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_estadio.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_estadio.ggApiPlayerType == 'vimeo') {
					me._video_estadio.ggApiPlayer.pause();
					me._video_estadio.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_estadio");
			}
		}
		me._svg_estadio_1.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_estadio.appendChild(me._svg_estadio_1);
		me._videos.appendChild(me._video_rec_estadio);
		el=me._video_rec_kennedy=document.createElement('div');
		el.ggId="video_rec_kennedy";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_kennedy.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_kennedy.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_kennedy.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_kennedy.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_kennedy.style.transition='transform 0s';
				if (me._video_rec_kennedy.ggCurrentLogicStateScaling == 0) {
					me._video_rec_kennedy.ggParameter.sx = 0.6;
					me._video_rec_kennedy.ggParameter.sy = 0.6;
					me._video_rec_kennedy.style.transform=parameterToTransform(me._video_rec_kennedy.ggParameter);
					skin.updateSize(me._video_rec_kennedy);
				}
				else {
					me._video_rec_kennedy.ggParameter.sx = 1;
					me._video_rec_kennedy.ggParameter.sy = 1;
					me._video_rec_kennedy.style.transform=parameterToTransform(me._video_rec_kennedy.ggParameter);
					skin.updateSize(me._video_rec_kennedy);
				}
			}
		}
		me._video_rec_kennedy.logicBlock_scaling();
		me._video_rec_kennedy.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_kennedy=document.createElement('div');
		me._video_kennedy.seekbars = [];
			me._video_kennedy.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_kennedy.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_kennedy.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_kennedy.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_kennedy.hasChildNodes()) {
				me._video_kennedy.removeChild(me._video_kennedy.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_kennedy.ggVideoNotLoaded == false && me._video_kennedy.ggDeactivate && player.isPlaying('video_kennedy')) { me._video_kennedy.ggDeactivate(); }
				me._video_kennedy.ggVideoNotLoaded = true;
				return;
			}
			me._video_kennedy.ggVideoNotLoaded = false;
			me._video_kennedy__vid=document.createElement('iframe');
			me._video_kennedy__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=0&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_kennedy__vid.setAttribute('src', ggVideoUrl);
			me._video_kennedy__vid.setAttribute('width', '100%');
			me._video_kennedy__vid.setAttribute('height', '100%');
			me._video_kennedy__vid.setAttribute('allow', 'autoplay');
			me._video_kennedy__vid.setAttribute('allowfullscreen', 'true');
			me._video_kennedy__vid.setAttribute('style', 'border:none; ; ;');
			me._video_kennedy.appendChild(me._video_kennedy__vid);
			me._video_kennedy.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_kennedy.ggYoutubeApiReady();}
		}
		el.ggId="Video_kennedy";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_kennedy.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_kennedy.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_kennedy.appendChild(me._video_kennedy);
		el=me._svg_kennedy=document.createElement('div');
		els=me._svg_kennedy__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_kennedy__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _kennedy";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_kennedy.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_kennedy.onclick=function (e) {
			me._video_rec_estadio.style.transition='none';
			me._video_rec_estadio.style.visibility='hidden';
			me._video_rec_estadio.ggVisible=false;
			if (me._video_estadio.ggApiPlayer) {
				if (me._video_estadio.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_estadio.ggApiPlayer.pauseVideo();
						me._video_estadio.ggApiPlayer.seekTo(0);
					};
					if (me._video_estadio.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_estadio.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_estadio.ggApiPlayerType == 'vimeo') {
					me._video_estadio.ggApiPlayer.pause();
					me._video_estadio.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_estadio");
			}
		}
		me._svg_kennedy.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_kennedy.appendChild(me._svg_kennedy);
		me._videos.appendChild(me._video_rec_kennedy);
		el=me._video_rec_rual25=document.createElement('div');
		el.ggId="video_rec_rual25";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_rual25.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_rual25.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_rual25.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_rual25.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_rual25.style.transition='transform 0s';
				if (me._video_rec_rual25.ggCurrentLogicStateScaling == 0) {
					me._video_rec_rual25.ggParameter.sx = 0.6;
					me._video_rec_rual25.ggParameter.sy = 0.6;
					me._video_rec_rual25.style.transform=parameterToTransform(me._video_rec_rual25.ggParameter);
					skin.updateSize(me._video_rec_rual25);
				}
				else {
					me._video_rec_rual25.ggParameter.sx = 1;
					me._video_rec_rual25.ggParameter.sy = 1;
					me._video_rec_rual25.style.transform=parameterToTransform(me._video_rec_rual25.ggParameter);
					skin.updateSize(me._video_rec_rual25);
				}
			}
		}
		me._video_rec_rual25.logicBlock_scaling();
		me._video_rec_rual25.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_rual25=document.createElement('div');
		me._video_rual25.seekbars = [];
			me._video_rual25.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_rual25.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_rual25.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_rual25.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_rual25.hasChildNodes()) {
				me._video_rual25.removeChild(me._video_rual25.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_rual25.ggVideoNotLoaded == false && me._video_rual25.ggDeactivate && player.isPlaying('video_rual25')) { me._video_rual25.ggDeactivate(); }
				me._video_rual25.ggVideoNotLoaded = true;
				return;
			}
			me._video_rual25.ggVideoNotLoaded = false;
			me._video_rual25__vid=document.createElement('iframe');
			me._video_rual25__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_rual25__vid.setAttribute('src', ggVideoUrl);
			me._video_rual25__vid.setAttribute('width', '100%');
			me._video_rual25__vid.setAttribute('height', '100%');
			me._video_rual25__vid.setAttribute('allow', 'autoplay');
			me._video_rual25__vid.setAttribute('allowfullscreen', 'true');
			me._video_rual25__vid.setAttribute('style', 'border:none; ; ;');
			me._video_rual25.appendChild(me._video_rual25__vid);
			me._video_rual25__vid.id = 'youtube-video';
			me._video_rual25.ggYoutubeApiReady = function() {
				me._video_rual25.ggApiPlayerType = 'youtube';
				me._video_rual25.ggApiPlayerReady = false;
				me._video_rual25.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_rual25.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_rual25.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_rual25.ggMediaEnded) {
								me._video_rual25.ggMediaEnded();
							}
							if (event.data == 1 && me._video_rual25.ggActivate) {
								me._video_rual25.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_rual25.ggDeactivate) {
								me._video_rual25.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_rual25' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_rual25.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_rual25.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_rual25.ggApiPlayer.isMuted()) skin._video_rual25.ggApiPlayer.unMute(); else skin._video_rual25.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_rual25' || args.id == '_main') {
						if (args.type == 'set') skin._video_rual25.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_rual25.ggApiPlayer.setVolume(skin._video_rual25.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_rual25.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_rual25.ggYoutubeApiReady();}
		}
		el.ggId="Video_rual25";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rual25.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rual25.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_rual25.appendChild(me._video_rual25);
		el=me._svg_rual25=document.createElement('div');
		els=me._svg_rual25__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_rual25__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _rual25";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_rual25.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_rual25.onclick=function (e) {
			me._video_rec_estadio.style.transition='none';
			me._video_rec_estadio.style.visibility='hidden';
			me._video_rec_estadio.ggVisible=false;
			if (me._video_estadio.ggApiPlayer) {
				if (me._video_estadio.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_estadio.ggApiPlayer.pauseVideo();
						me._video_estadio.ggApiPlayer.seekTo(0);
					};
					if (me._video_estadio.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_estadio.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_estadio.ggApiPlayerType == 'vimeo') {
					me._video_estadio.ggApiPlayer.pause();
					me._video_estadio.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_estadio");
			}
		}
		me._svg_rual25.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_rual25.appendChild(me._svg_rual25);
		me._videos.appendChild(me._video_rec_rual25);
		el=me._video_rec_gabinete_prefeito=document.createElement('div');
		el.ggId="video_rec_Gabinete_Prefeito";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_gabinete_prefeito.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_gabinete_prefeito.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_gabinete_prefeito.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_gabinete_prefeito.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_gabinete_prefeito.style.transition='transform 0s';
				if (me._video_rec_gabinete_prefeito.ggCurrentLogicStateScaling == 0) {
					me._video_rec_gabinete_prefeito.ggParameter.sx = 0.6;
					me._video_rec_gabinete_prefeito.ggParameter.sy = 0.6;
					me._video_rec_gabinete_prefeito.style.transform=parameterToTransform(me._video_rec_gabinete_prefeito.ggParameter);
					skin.updateSize(me._video_rec_gabinete_prefeito);
				}
				else {
					me._video_rec_gabinete_prefeito.ggParameter.sx = 1;
					me._video_rec_gabinete_prefeito.ggParameter.sy = 1;
					me._video_rec_gabinete_prefeito.style.transform=parameterToTransform(me._video_rec_gabinete_prefeito.ggParameter);
					skin.updateSize(me._video_rec_gabinete_prefeito);
				}
			}
		}
		me._video_rec_gabinete_prefeito.logicBlock_scaling();
		me._video_rec_gabinete_prefeito.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_gabinete_prefeito=document.createElement('div');
		me._video_gabinete_prefeito.seekbars = [];
			me._video_gabinete_prefeito.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_gabinete_prefeito.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_gabinete_prefeito.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_gabinete_prefeito.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_gabinete_prefeito.hasChildNodes()) {
				me._video_gabinete_prefeito.removeChild(me._video_gabinete_prefeito.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_gabinete_prefeito.ggVideoNotLoaded == false && me._video_gabinete_prefeito.ggDeactivate && player.isPlaying('video_gabinete_prefeito')) { me._video_gabinete_prefeito.ggDeactivate(); }
				me._video_gabinete_prefeito.ggVideoNotLoaded = true;
				return;
			}
			me._video_gabinete_prefeito.ggVideoNotLoaded = false;
			me._video_gabinete_prefeito__vid=document.createElement('iframe');
			me._video_gabinete_prefeito__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_gabinete_prefeito__vid.setAttribute('src', ggVideoUrl);
			me._video_gabinete_prefeito__vid.setAttribute('width', '100%');
			me._video_gabinete_prefeito__vid.setAttribute('height', '100%');
			me._video_gabinete_prefeito__vid.setAttribute('allow', 'autoplay');
			me._video_gabinete_prefeito__vid.setAttribute('allowfullscreen', 'true');
			me._video_gabinete_prefeito__vid.setAttribute('style', 'border:none; ; ;');
			me._video_gabinete_prefeito.appendChild(me._video_gabinete_prefeito__vid);
			me._video_gabinete_prefeito__vid.id = 'youtube-video';
			me._video_gabinete_prefeito.ggYoutubeApiReady = function() {
				me._video_gabinete_prefeito.ggApiPlayerType = 'youtube';
				me._video_gabinete_prefeito.ggApiPlayerReady = false;
				me._video_gabinete_prefeito.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_gabinete_prefeito.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_gabinete_prefeito.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_gabinete_prefeito.ggMediaEnded) {
								me._video_gabinete_prefeito.ggMediaEnded();
							}
							if (event.data == 1 && me._video_gabinete_prefeito.ggActivate) {
								me._video_gabinete_prefeito.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_gabinete_prefeito.ggDeactivate) {
								me._video_gabinete_prefeito.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_Gabinete_Prefeito' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_gabinete_prefeito.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_gabinete_prefeito.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_gabinete_prefeito.ggApiPlayer.isMuted()) skin._video_gabinete_prefeito.ggApiPlayer.unMute(); else skin._video_gabinete_prefeito.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_Gabinete_Prefeito' || args.id == '_main') {
						if (args.type == 'set') skin._video_gabinete_prefeito.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_gabinete_prefeito.ggApiPlayer.setVolume(skin._video_gabinete_prefeito.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_gabinete_prefeito.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_gabinete_prefeito.ggYoutubeApiReady();}
		}
		el.ggId="Video_Gabinete_Prefeito";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_gabinete_prefeito.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_gabinete_prefeito.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_gabinete_prefeito.appendChild(me._video_gabinete_prefeito);
		el=me._svg_gabinete_prefeito=document.createElement('div');
		els=me._svg_gabinete_prefeito__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_gabinete_prefeito__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _Gabinete_Prefeito";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_gabinete_prefeito.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_gabinete_prefeito.onclick=function (e) {
			me._video_rec_gabinete_prefeito.style.transition='none';
			me._video_rec_gabinete_prefeito.style.visibility='hidden';
			me._video_rec_gabinete_prefeito.ggVisible=false;
			if (me._video_gabinete_prefeito.ggApiPlayer) {
				if (me._video_gabinete_prefeito.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_gabinete_prefeito.ggApiPlayer.pauseVideo();
						me._video_gabinete_prefeito.ggApiPlayer.seekTo(0);
					};
					if (me._video_gabinete_prefeito.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_gabinete_prefeito.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_gabinete_prefeito.ggApiPlayerType == 'vimeo') {
					me._video_gabinete_prefeito.ggApiPlayer.pause();
					me._video_gabinete_prefeito.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_Gabinete_Prefeito");
			}
		}
		me._svg_gabinete_prefeito.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_gabinete_prefeito.appendChild(me._svg_gabinete_prefeito);
		me._videos.appendChild(me._video_rec_gabinete_prefeito);
		el=me._video_rec_escadaria=document.createElement('div');
		el.ggId="video_rec_escadaria";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_escadaria.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_escadaria.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_escadaria.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_escadaria.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_escadaria.style.transition='transform 0s';
				if (me._video_rec_escadaria.ggCurrentLogicStateScaling == 0) {
					me._video_rec_escadaria.ggParameter.sx = 0.6;
					me._video_rec_escadaria.ggParameter.sy = 0.6;
					me._video_rec_escadaria.style.transform=parameterToTransform(me._video_rec_escadaria.ggParameter);
					skin.updateSize(me._video_rec_escadaria);
				}
				else {
					me._video_rec_escadaria.ggParameter.sx = 1;
					me._video_rec_escadaria.ggParameter.sy = 1;
					me._video_rec_escadaria.style.transform=parameterToTransform(me._video_rec_escadaria.ggParameter);
					skin.updateSize(me._video_rec_escadaria);
				}
			}
		}
		me._video_rec_escadaria.logicBlock_scaling();
		me._video_rec_escadaria.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_gabinete_escadaria=document.createElement('div');
		me._video_gabinete_escadaria.seekbars = [];
			me._video_gabinete_escadaria.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_gabinete_escadaria.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_gabinete_escadaria.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_gabinete_escadaria.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_gabinete_escadaria.hasChildNodes()) {
				me._video_gabinete_escadaria.removeChild(me._video_gabinete_escadaria.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_gabinete_escadaria.ggVideoNotLoaded == false && me._video_gabinete_escadaria.ggDeactivate && player.isPlaying('video_gabinete_escadaria')) { me._video_gabinete_escadaria.ggDeactivate(); }
				me._video_gabinete_escadaria.ggVideoNotLoaded = true;
				return;
			}
			me._video_gabinete_escadaria.ggVideoNotLoaded = false;
			me._video_gabinete_escadaria__vid=document.createElement('iframe');
			me._video_gabinete_escadaria__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=0&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_gabinete_escadaria__vid.setAttribute('src', ggVideoUrl);
			me._video_gabinete_escadaria__vid.setAttribute('width', '100%');
			me._video_gabinete_escadaria__vid.setAttribute('height', '100%');
			me._video_gabinete_escadaria__vid.setAttribute('allow', 'autoplay');
			me._video_gabinete_escadaria__vid.setAttribute('allowfullscreen', 'true');
			me._video_gabinete_escadaria__vid.setAttribute('style', 'border:none; ; ;');
			me._video_gabinete_escadaria.appendChild(me._video_gabinete_escadaria__vid);
			me._video_gabinete_escadaria.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_gabinete_escadaria.ggYoutubeApiReady();}
		}
		el.ggId="Video_Gabinete_escadaria";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_gabinete_escadaria.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_gabinete_escadaria.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_escadaria.appendChild(me._video_gabinete_escadaria);
		el=me._svg_escadaria=document.createElement('div');
		els=me._svg_escadaria__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_escadaria__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _escadaria";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_escadaria.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_escadaria.onclick=function (e) {
			me._video_rec_escadaria.style.transition='none';
			me._video_rec_escadaria.style.visibility='hidden';
			me._video_rec_escadaria.ggVisible=false;
				player.stopSound("Video_escadaria");
		}
		me._svg_escadaria.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_escadaria.appendChild(me._svg_escadaria);
		me._videos.appendChild(me._video_rec_escadaria);
		el=me._video_rec_parque_dos_buritis=document.createElement('div');
		el.ggId="video_rec_Parque_dos_Buritis";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_parque_dos_buritis.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_parque_dos_buritis.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_parque_dos_buritis.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_parque_dos_buritis.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_parque_dos_buritis.style.transition='transform 0s';
				if (me._video_rec_parque_dos_buritis.ggCurrentLogicStateScaling == 0) {
					me._video_rec_parque_dos_buritis.ggParameter.sx = 0.6;
					me._video_rec_parque_dos_buritis.ggParameter.sy = 0.6;
					me._video_rec_parque_dos_buritis.style.transform=parameterToTransform(me._video_rec_parque_dos_buritis.ggParameter);
					skin.updateSize(me._video_rec_parque_dos_buritis);
				}
				else {
					me._video_rec_parque_dos_buritis.ggParameter.sx = 1;
					me._video_rec_parque_dos_buritis.ggParameter.sy = 1;
					me._video_rec_parque_dos_buritis.style.transform=parameterToTransform(me._video_rec_parque_dos_buritis.ggParameter);
					skin.updateSize(me._video_rec_parque_dos_buritis);
				}
			}
		}
		me._video_rec_parque_dos_buritis.logicBlock_scaling();
		me._video_rec_parque_dos_buritis.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_parque_dos_buritis=document.createElement('div');
		me._video_parque_dos_buritis.seekbars = [];
			me._video_parque_dos_buritis.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_parque_dos_buritis.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_parque_dos_buritis.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_parque_dos_buritis.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_parque_dos_buritis.hasChildNodes()) {
				me._video_parque_dos_buritis.removeChild(me._video_parque_dos_buritis.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_parque_dos_buritis.ggVideoNotLoaded == false && me._video_parque_dos_buritis.ggDeactivate && player.isPlaying('video_parque_dos_buritis')) { me._video_parque_dos_buritis.ggDeactivate(); }
				me._video_parque_dos_buritis.ggVideoNotLoaded = true;
				return;
			}
			me._video_parque_dos_buritis.ggVideoNotLoaded = false;
			me._video_parque_dos_buritis__vid=document.createElement('iframe');
			me._video_parque_dos_buritis__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_parque_dos_buritis__vid.setAttribute('src', ggVideoUrl);
			me._video_parque_dos_buritis__vid.setAttribute('width', '100%');
			me._video_parque_dos_buritis__vid.setAttribute('height', '100%');
			me._video_parque_dos_buritis__vid.setAttribute('allow', 'autoplay');
			me._video_parque_dos_buritis__vid.setAttribute('allowfullscreen', 'true');
			me._video_parque_dos_buritis__vid.setAttribute('style', 'border:none; ; ;');
			me._video_parque_dos_buritis.appendChild(me._video_parque_dos_buritis__vid);
			me._video_parque_dos_buritis__vid.id = 'youtube-video';
			me._video_parque_dos_buritis.ggYoutubeApiReady = function() {
				me._video_parque_dos_buritis.ggApiPlayerType = 'youtube';
				me._video_parque_dos_buritis.ggApiPlayerReady = false;
				me._video_parque_dos_buritis.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_parque_dos_buritis.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_parque_dos_buritis.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_parque_dos_buritis.ggMediaEnded) {
								me._video_parque_dos_buritis.ggMediaEnded();
							}
							if (event.data == 1 && me._video_parque_dos_buritis.ggActivate) {
								me._video_parque_dos_buritis.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_parque_dos_buritis.ggDeactivate) {
								me._video_parque_dos_buritis.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_Parque_dos_Buritis' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_parque_dos_buritis.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_parque_dos_buritis.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_parque_dos_buritis.ggApiPlayer.isMuted()) skin._video_parque_dos_buritis.ggApiPlayer.unMute(); else skin._video_parque_dos_buritis.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_Parque_dos_Buritis' || args.id == '_main') {
						if (args.type == 'set') skin._video_parque_dos_buritis.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_parque_dos_buritis.ggApiPlayer.setVolume(skin._video_parque_dos_buritis.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_parque_dos_buritis.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_parque_dos_buritis.ggYoutubeApiReady();}
		}
		el.ggId="Video_Parque_dos_Buritis";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_parque_dos_buritis.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_parque_dos_buritis.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_parque_dos_buritis.appendChild(me._video_parque_dos_buritis);
		el=me._svg_parque_dos_buritis=document.createElement('div');
		els=me._svg_parque_dos_buritis__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_parque_dos_buritis__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _Parque_dos_Buritis";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_parque_dos_buritis.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_parque_dos_buritis.onclick=function (e) {
			me._video_rec_parque_dos_buritis.style.transition='none';
			me._video_rec_parque_dos_buritis.style.visibility='hidden';
			me._video_rec_parque_dos_buritis.ggVisible=false;
			if (me._video_parque_dos_buritis.ggApiPlayer) {
				if (me._video_parque_dos_buritis.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_parque_dos_buritis.ggApiPlayer.pauseVideo();
						me._video_parque_dos_buritis.ggApiPlayer.seekTo(0);
					};
					if (me._video_parque_dos_buritis.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_parque_dos_buritis.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_parque_dos_buritis.ggApiPlayerType == 'vimeo') {
					me._video_parque_dos_buritis.ggApiPlayer.pause();
					me._video_parque_dos_buritis.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_Parque_dos_Buritis");
			}
		}
		me._svg_parque_dos_buritis.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_parque_dos_buritis.appendChild(me._svg_parque_dos_buritis);
		me._videos.appendChild(me._video_rec_parque_dos_buritis);
		el=me._video_rec_ubs_araci=document.createElement('div');
		el.ggId="video_rec_UBS_Araci";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_ubs_araci.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_ubs_araci.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_ubs_araci.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_ubs_araci.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_ubs_araci.style.transition='transform 0s';
				if (me._video_rec_ubs_araci.ggCurrentLogicStateScaling == 0) {
					me._video_rec_ubs_araci.ggParameter.sx = 0.6;
					me._video_rec_ubs_araci.ggParameter.sy = 0.6;
					me._video_rec_ubs_araci.style.transform=parameterToTransform(me._video_rec_ubs_araci.ggParameter);
					skin.updateSize(me._video_rec_ubs_araci);
				}
				else {
					me._video_rec_ubs_araci.ggParameter.sx = 1;
					me._video_rec_ubs_araci.ggParameter.sy = 1;
					me._video_rec_ubs_araci.style.transform=parameterToTransform(me._video_rec_ubs_araci.ggParameter);
					skin.updateSize(me._video_rec_ubs_araci);
				}
			}
		}
		me._video_rec_ubs_araci.logicBlock_scaling();
		me._video_rec_ubs_araci.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_ubs_araci_1=document.createElement('div');
		me._video_ubs_araci_1.seekbars = [];
			me._video_ubs_araci_1.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_ubs_araci_1.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_ubs_araci_1.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_ubs_araci_1.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_ubs_araci_1.hasChildNodes()) {
				me._video_ubs_araci_1.removeChild(me._video_ubs_araci_1.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_ubs_araci_1.ggVideoNotLoaded == false && me._video_ubs_araci_1.ggDeactivate && player.isPlaying('video_ubs_araci_1')) { me._video_ubs_araci_1.ggDeactivate(); }
				me._video_ubs_araci_1.ggVideoNotLoaded = true;
				return;
			}
			me._video_ubs_araci_1.ggVideoNotLoaded = false;
			me._video_ubs_araci_1__vid=document.createElement('iframe');
			me._video_ubs_araci_1__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=0&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_ubs_araci_1__vid.setAttribute('src', ggVideoUrl);
			me._video_ubs_araci_1__vid.setAttribute('width', '100%');
			me._video_ubs_araci_1__vid.setAttribute('height', '100%');
			me._video_ubs_araci_1__vid.setAttribute('allow', 'autoplay');
			me._video_ubs_araci_1__vid.setAttribute('allowfullscreen', 'true');
			me._video_ubs_araci_1__vid.setAttribute('style', 'border:none; ; ;');
			me._video_ubs_araci_1.appendChild(me._video_ubs_araci_1__vid);
			me._video_ubs_araci_1.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_ubs_araci_1.ggYoutubeApiReady();}
		}
		el.ggId="Video_UBS_Araci_1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_ubs_araci_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_ubs_araci_1.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_ubs_araci.appendChild(me._video_ubs_araci_1);
		el=me._svg_ubs_araci=document.createElement('div');
		els=me._svg_ubs_araci__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_ubs_araci__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _UBS_Araci";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_ubs_araci.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_ubs_araci.onclick=function (e) {
			me._video_rec_ubs_araci.style.transition='none';
			me._video_rec_ubs_araci.style.visibility='hidden';
			me._video_rec_ubs_araci.ggVisible=false;
			if (me._video_ubs_araci.ggApiPlayer) {
				if (me._video_ubs_araci.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						me._video_ubs_araci.ggApiPlayer.pauseVideo();
						me._video_ubs_araci.ggApiPlayer.seekTo(0);
					};
					if (me._video_ubs_araci.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (me._video_ubs_araci.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (me._video_ubs_araci.ggApiPlayerType == 'vimeo') {
					me._video_ubs_araci.ggApiPlayer.pause();
					me._video_ubs_araci.ggApiPlayer.setCurrentTime(0);
				}
			} else {
				player.stopSound("Video_UBS_Araci");
			}
		}
		me._svg_ubs_araci.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_ubs_araci.appendChild(me._svg_ubs_araci);
		me._videos.appendChild(me._video_rec_ubs_araci);
		el=me._video_rec_ubs_novo=document.createElement('div');
		el.ggId="video_rec_UBS_Novo";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 374px;';
		hs+='left : calc(50% - ((632px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((374px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 632px;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_rec_ubs_novo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_rec_ubs_novo.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 450)) && 
				((player.getIsMobile() == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._video_rec_ubs_novo.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._video_rec_ubs_novo.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._video_rec_ubs_novo.style.transition='transform 0s';
				if (me._video_rec_ubs_novo.ggCurrentLogicStateScaling == 0) {
					me._video_rec_ubs_novo.ggParameter.sx = 0.6;
					me._video_rec_ubs_novo.ggParameter.sy = 0.6;
					me._video_rec_ubs_novo.style.transform=parameterToTransform(me._video_rec_ubs_novo.ggParameter);
					skin.updateSize(me._video_rec_ubs_novo);
				}
				else {
					me._video_rec_ubs_novo.ggParameter.sx = 1;
					me._video_rec_ubs_novo.ggParameter.sy = 1;
					me._video_rec_ubs_novo.style.transform=parameterToTransform(me._video_rec_ubs_novo.ggParameter);
					skin.updateSize(me._video_rec_ubs_novo);
				}
			}
		}
		me._video_rec_ubs_novo.logicBlock_scaling();
		me._video_rec_ubs_novo.ggUpdatePosition=function (useTransition) {
		}
		el=me._video_ubs_araci=document.createElement('div');
		me._video_ubs_araci.seekbars = [];
			me._video_ubs_araci.ggYoutubeApiReady = function() { skin.ggYoutubeApiLoaded = true;}
		me._video_ubs_araci.ggInitMedia = function(media) {
			var notifySeekbars = function() {
				for (var i = 0; i < me._video_ubs_araci.seekbars.length; i++) {
					var seekbar = me.findElements(me._video_ubs_araci.seekbars[i]);
					if (seekbar.length > 0) seekbar[0].ggConnectToMediaEl();
				}
			}
			while (me._video_ubs_araci.hasChildNodes()) {
				me._video_ubs_araci.removeChild(me._video_ubs_araci.lastChild);
			}
			if(media == '') {
				notifySeekbars();
				if (me._video_ubs_araci.ggVideoNotLoaded == false && me._video_ubs_araci.ggDeactivate && player.isPlaying('video_ubs_araci')) { me._video_ubs_araci.ggDeactivate(); }
				me._video_ubs_araci.ggVideoNotLoaded = true;
				return;
			}
			me._video_ubs_araci.ggVideoNotLoaded = false;
			me._video_ubs_araci__vid=document.createElement('iframe');
			me._video_ubs_araci__vid.className='ggskin ggskin_video';
			var ggYoutubeMedia = media;
			var ggTimeParam = '';
			if (ggYoutubeMedia.indexOf('&') != -1) {
				ggTimeParam = 'start' + media.slice(ggYoutubeMedia.indexOf('&') + 2) + '&amp;';
				ggYoutubeMedia = ggYoutubeMedia.slice(0, ggYoutubeMedia.indexOf('&'));
			}
			var ggVideoParams = '?' + ggTimeParam + 'autoplay=0&amp;controls=1&amp;loop=0&amp;enablejsapi=1&amp;rel=0';
			var ggVideoUrl = 'https://www.youtube.com/embed/' + ggYoutubeMedia + ggVideoParams;
			me._video_ubs_araci__vid.setAttribute('src', ggVideoUrl);
			me._video_ubs_araci__vid.setAttribute('width', '100%');
			me._video_ubs_araci__vid.setAttribute('height', '100%');
			me._video_ubs_araci__vid.setAttribute('allow', 'autoplay');
			me._video_ubs_araci__vid.setAttribute('allowfullscreen', 'true');
			me._video_ubs_araci__vid.setAttribute('style', 'border:none; ; ;');
			me._video_ubs_araci.appendChild(me._video_ubs_araci__vid);
			me._video_ubs_araci__vid.id = 'youtube-video';
			me._video_ubs_araci.ggYoutubeApiReady = function() {
				me._video_ubs_araci.ggApiPlayerType = 'youtube';
				me._video_ubs_araci.ggApiPlayerReady = false;
				me._video_ubs_araci.ggApiPlayer = new YT.Player('youtube-video', {
					events: {
						'onReady': function(event) {
							me._video_ubs_araci.ggApiPlayerReady = true;
							if (me.player.getPlayerMuted()) me._video_ubs_araci.ggApiPlayer.mute();
						},
						'onStateChange': function(event) {
							if (event.data == 0 && me._video_ubs_araci.ggMediaEnded) {
								me._video_ubs_araci.ggMediaEnded();
							}
							if (event.data == 1 && me._video_ubs_araci.ggActivate) {
								me._video_ubs_araci.ggActivate();
							}
							if ((event.data == 0 || event.data == 2) && me._video_ubs_araci.ggDeactivate) {
								me._video_ubs_araci.ggDeactivate();
							}
						}
					}
				});
				player.addListener('elementmuted', function(args) {
					if (args.id == 'Video_UBS_Araci' || args.id == '_all' || args.id == '_main') {
						if (args.state == 0) skin._video_ubs_araci.ggApiPlayer.unMute();
						if (args.state == 1) skin._video_ubs_araci.ggApiPlayer.mute();
						if (args.state == -1) { if (skin._video_ubs_araci.ggApiPlayer.isMuted()) skin._video_ubs_araci.ggApiPlayer.unMute(); else skin._video_ubs_araci.ggApiPlayer.mute(); }
					}
				});
				player.addListener('elementvolume', function(args) {
					if (args.id == 'Video_UBS_Araci' || args.id == '_main') {
						if (args.type == 'set') skin._video_ubs_araci.ggApiPlayer.setVolume(args.volume * 100);
						if (args.type == 'change') skin._video_ubs_araci.ggApiPlayer.setVolume(skin._video_ubs_araci.ggApiPlayer.getVolume() + args.volume * 100);
					}
				});
			}
			me._video_ubs_araci.ggVideoSource = media;
			if (skin.ggYoutubeApiLoaded && skin.ggYoutubeApiLoaded == true) {me._video_ubs_araci.ggYoutubeApiReady();}
		}
		el.ggId="Video_UBS_Araci";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_video ";
		el.ggType='video';
		hs ='';
		hs+='height : 302px;';
		hs+='left : calc(50% - ((92.0886% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((302px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 92.0886%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._video_ubs_araci.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._video_ubs_araci.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_ubs_novo.appendChild(me._video_ubs_araci);
		el=me._svg_ubs_novo=document.createElement('div');
		els=me._svg_ubs_novo__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_ubs_novo__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _UBS_Novo";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 11px;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_ubs_novo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_ubs_novo.onclick=function (e) {
			me._video_rec_ubs_novo.style.transition='none';
			me._video_rec_ubs_novo.style.visibility='hidden';
			me._video_rec_ubs_novo.ggVisible=false;
				player.stopSound("Video_UBS_Novo");
		}
		me._svg_ubs_novo.ggUpdatePosition=function (useTransition) {
		}
		me._video_rec_ubs_novo.appendChild(me._svg_ubs_novo);
		me._videos.appendChild(me._video_rec_ubs_novo);
		me.divSkin.appendChild(me._videos);
		el=me._fotos=document.createElement('div');
		el.ggId="Fotos";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 100%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._fotos.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._fotos.ggUpdatePosition=function (useTransition) {
		}
		el=me._fotos_inglaterra=document.createElement('div');
		el.ggId="fotos_inglaterra";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._fotos_inglaterra.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._fotos_inglaterra.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("Av_Inglaterra") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._fotos_inglaterra.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._fotos_inglaterra.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._fotos_inglaterra.style.transition='';
				if (me._fotos_inglaterra.ggCurrentLogicStateVisible == 0) {
					me._fotos_inglaterra.style.visibility="hidden";
					me._fotos_inglaterra.ggVisible=false;
				}
				else {
					me._fotos_inglaterra.style.visibility="hidden";
					me._fotos_inglaterra.ggVisible=false;
				}
			}
		}
		me._fotos_inglaterra.logicBlock_visible();
		me._fotos_inglaterra.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_48=document.createElement('div');
		els=me._text_48__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_48.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/av_inglaterra\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_48.ggUpdateText();
		el.appendChild(els);
		me._text_48.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_48.ggUpdatePosition=function (useTransition) {
		}
		me._fotos_inglaterra.appendChild(me._text_48);
		el=me._svg_fotos8=document.createElement('div');
		els=me._svg_fotos8__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos8__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos8.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos8.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos8.ggUpdatePosition=function (useTransition) {
		}
		me._fotos_inglaterra.appendChild(me._svg_fotos8);
		me._fotos.appendChild(me._fotos_inglaterra);
		el=me._av_jose_alencar=document.createElement('div');
		el.ggId="av_jose_alencar";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._av_jose_alencar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._av_jose_alencar.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("av_jose_alencar") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._av_jose_alencar.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._av_jose_alencar.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._av_jose_alencar.style.transition='';
				if (me._av_jose_alencar.ggCurrentLogicStateVisible == 0) {
					me._av_jose_alencar.style.visibility="hidden";
					me._av_jose_alencar.ggVisible=false;
				}
				else {
					me._av_jose_alencar.style.visibility="hidden";
					me._av_jose_alencar.ggVisible=false;
				}
			}
		}
		me._av_jose_alencar.logicBlock_visible();
		me._av_jose_alencar.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_47=document.createElement('div');
		els=me._text_47__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_47.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/av_jose_alencar\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_47.ggUpdateText();
		el.appendChild(els);
		me._text_47.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_47.ggUpdatePosition=function (useTransition) {
		}
		me._av_jose_alencar.appendChild(me._text_47);
		el=me._svg_fotos7=document.createElement('div');
		els=me._svg_fotos7__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos7__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos7.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos7.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos7.ggUpdatePosition=function (useTransition) {
		}
		me._av_jose_alencar.appendChild(me._svg_fotos7);
		me._fotos.appendChild(me._av_jose_alencar);
		el=me._av_paraiso=document.createElement('div');
		el.ggId="av_paraiso";
		el.ggDx=0;
		el.ggDy=-1;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) - 1px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._av_paraiso.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._av_paraiso.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("Av_Para\xedso") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._av_paraiso.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._av_paraiso.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._av_paraiso.style.transition='';
				if (me._av_paraiso.ggCurrentLogicStateVisible == 0) {
					me._av_paraiso.style.visibility="hidden";
					me._av_paraiso.ggVisible=false;
				}
				else {
					me._av_paraiso.style.visibility="hidden";
					me._av_paraiso.ggVisible=false;
				}
			}
		}
		me._av_paraiso.logicBlock_visible();
		me._av_paraiso.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_46=document.createElement('div');
		els=me._text_46__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_46.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/av_paraiso\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_46.ggUpdateText();
		el.appendChild(els);
		me._text_46.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_46.ggUpdatePosition=function (useTransition) {
		}
		me._av_paraiso.appendChild(me._text_46);
		el=me._svg_fotos6=document.createElement('div');
		els=me._svg_fotos6__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos6__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos6.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos6.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos6.ggUpdatePosition=function (useTransition) {
		}
		me._av_paraiso.appendChild(me._svg_fotos6);
		me._fotos.appendChild(me._av_paraiso);
		el=me._distrito_santa_luzia=document.createElement('div');
		el.ggId="distrito_santa_luzia";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._distrito_santa_luzia.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._distrito_santa_luzia.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("Dist_santa_luzia") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._distrito_santa_luzia.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._distrito_santa_luzia.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._distrito_santa_luzia.style.transition='';
				if (me._distrito_santa_luzia.ggCurrentLogicStateVisible == 0) {
					me._distrito_santa_luzia.style.visibility="hidden";
					me._distrito_santa_luzia.ggVisible=false;
				}
				else {
					me._distrito_santa_luzia.style.visibility="hidden";
					me._distrito_santa_luzia.ggVisible=false;
				}
			}
		}
		me._distrito_santa_luzia.logicBlock_visible();
		me._distrito_santa_luzia.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_45=document.createElement('div');
		els=me._text_45__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_45.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/distrito_santa_luzia\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_45.ggUpdateText();
		el.appendChild(els);
		me._text_45.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_45.ggUpdatePosition=function (useTransition) {
		}
		me._distrito_santa_luzia.appendChild(me._text_45);
		el=me._svg_fotos5=document.createElement('div');
		els=me._svg_fotos5__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos5__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos5.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos5.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos5.ggUpdatePosition=function (useTransition) {
		}
		me._distrito_santa_luzia.appendChild(me._svg_fotos5);
		me._fotos.appendChild(me._distrito_santa_luzia);
		el=me._estadio=document.createElement('div');
		el.ggId="estadio";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._estadio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._estadio.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("estadio") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._estadio.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._estadio.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._estadio.style.transition='';
				if (me._estadio.ggCurrentLogicStateVisible == 0) {
					me._estadio.style.visibility="hidden";
					me._estadio.ggVisible=false;
				}
				else {
					me._estadio.style.visibility="hidden";
					me._estadio.ggVisible=false;
				}
			}
		}
		me._estadio.logicBlock_visible();
		me._estadio.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_44=document.createElement('div');
		els=me._text_44__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_44.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/estadio\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_44.ggUpdateText();
		el.appendChild(els);
		me._text_44.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_44.ggUpdatePosition=function (useTransition) {
		}
		me._estadio.appendChild(me._text_44);
		el=me._svg_fotos4=document.createElement('div');
		els=me._svg_fotos4__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos4__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos4.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos4.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos4.ggUpdatePosition=function (useTransition) {
		}
		me._estadio.appendChild(me._svg_fotos4);
		me._fotos.appendChild(me._estadio);
		el=me._gabinete=document.createElement('div');
		el.ggId="gabinete";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._gabinete.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._gabinete.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("gabinete") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._gabinete.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._gabinete.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._gabinete.style.transition='';
				if (me._gabinete.ggCurrentLogicStateVisible == 0) {
					me._gabinete.style.visibility="hidden";
					me._gabinete.ggVisible=false;
				}
				else {
					me._gabinete.style.visibility="hidden";
					me._gabinete.ggVisible=false;
				}
			}
		}
		me._gabinete.logicBlock_visible();
		me._gabinete.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_43=document.createElement('div');
		els=me._text_43__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_43.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/gabinete\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_43.ggUpdateText();
		el.appendChild(els);
		me._text_43.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_43.ggUpdatePosition=function (useTransition) {
		}
		me._gabinete.appendChild(me._text_43);
		el=me._svg_fotos3=document.createElement('div');
		els=me._svg_fotos3__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos3__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos3.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos3.ggUpdatePosition=function (useTransition) {
		}
		me._gabinete.appendChild(me._svg_fotos3);
		me._fotos.appendChild(me._gabinete);
		el=me._ginasio=document.createElement('div');
		el.ggId="ginasio";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ginasio.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._ginasio.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("Ginasio") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._ginasio.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._ginasio.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._ginasio.style.transition='';
				if (me._ginasio.ggCurrentLogicStateVisible == 0) {
					me._ginasio.style.visibility="hidden";
					me._ginasio.ggVisible=false;
				}
				else {
					me._ginasio.style.visibility="hidden";
					me._ginasio.ggVisible=false;
				}
			}
		}
		me._ginasio.logicBlock_visible();
		me._ginasio.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_42=document.createElement('div');
		els=me._text_42__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_42.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/ginasio\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_42.ggUpdateText();
		el.appendChild(els);
		me._text_42.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_42.ggUpdatePosition=function (useTransition) {
		}
		me._ginasio.appendChild(me._text_42);
		el=me._svg_fotos2=document.createElement('div');
		els=me._svg_fotos2__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos2__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos2.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos2.ggUpdatePosition=function (useTransition) {
		}
		me._ginasio.appendChild(me._svg_fotos2);
		me._fotos.appendChild(me._ginasio);
		el=me._parque_dos_buritis=document.createElement('div');
		el.ggId="parque_dos_buritis";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._parque_dos_buritis.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._parque_dos_buritis.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("Parque_dos_Buritis") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._parque_dos_buritis.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._parque_dos_buritis.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._parque_dos_buritis.style.transition='';
				if (me._parque_dos_buritis.ggCurrentLogicStateVisible == 0) {
					me._parque_dos_buritis.style.visibility=(Number(me._parque_dos_buritis.style.opacity)>0||!me._parque_dos_buritis.style.opacity)?'inherit':'hidden';
					me._parque_dos_buritis.ggVisible=true;
				}
				else {
					me._parque_dos_buritis.style.visibility="hidden";
					me._parque_dos_buritis.ggVisible=false;
				}
			}
		}
		me._parque_dos_buritis.logicBlock_visible();
		me._parque_dos_buritis.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_41=document.createElement('div');
		els=me._text_41__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=-1;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_41.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/parque_dos_buritis\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_41.ggUpdateText();
		el.appendChild(els);
		me._text_41.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_41.ggUpdatePosition=function (useTransition) {
		}
		me._parque_dos_buritis.appendChild(me._text_41);
		el=me._svg_fotos1=document.createElement('div');
		els=me._svg_fotos1__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos1__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos1.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos1.ggUpdatePosition=function (useTransition) {
		}
		me._parque_dos_buritis.appendChild(me._svg_fotos1);
		me._fotos.appendChild(me._parque_dos_buritis);
		el=me._praca_ten_kennedy=document.createElement('div');
		el.ggId="praca_ten_kennedy";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._praca_ten_kennedy.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._praca_ten_kennedy.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("pra\xe7a_ten") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._praca_ten_kennedy.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._praca_ten_kennedy.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._praca_ten_kennedy.style.transition='';
				if (me._praca_ten_kennedy.ggCurrentLogicStateVisible == 0) {
					me._praca_ten_kennedy.style.visibility="hidden";
					me._praca_ten_kennedy.ggVisible=false;
				}
				else {
					me._praca_ten_kennedy.style.visibility="hidden";
					me._praca_ten_kennedy.ggVisible=false;
				}
			}
		}
		me._praca_ten_kennedy.logicBlock_visible();
		me._praca_ten_kennedy.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_40=document.createElement('div');
		els=me._text_40__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_40.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/praca_ten_kennedy\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>\n", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_40.ggUpdateText();
		el.appendChild(els);
		me._text_40.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_40.ggUpdatePosition=function (useTransition) {
		}
		me._praca_ten_kennedy.appendChild(me._text_40);
		el=me._svg_fotos0=document.createElement('div');
		els=me._svg_fotos0__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos0__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos0.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos0.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos0.ggUpdatePosition=function (useTransition) {
		}
		me._praca_ten_kennedy.appendChild(me._svg_fotos0);
		me._fotos.appendChild(me._praca_ten_kennedy);
		el=me._sala_de_monitoramento=document.createElement('div');
		el.ggId="sala_de_monitoramento";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 24px;';
		hs+='height : 80%;';
		hs+='left : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80% + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 80%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(4px);';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._sala_de_monitoramento.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._sala_de_monitoramento.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.ggUserdata.tags.indexOf("sala_monitoramento") != -1))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._sala_de_monitoramento.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._sala_de_monitoramento.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._sala_de_monitoramento.style.transition='';
				if (me._sala_de_monitoramento.ggCurrentLogicStateVisible == 0) {
					me._sala_de_monitoramento.style.visibility=(Number(me._sala_de_monitoramento.style.opacity)>0||!me._sala_de_monitoramento.style.opacity)?'inherit':'hidden';
					me._sala_de_monitoramento.ggVisible=true;
				}
				else {
					me._sala_de_monitoramento.style.visibility="hidden";
					me._sala_de_monitoramento.ggVisible=false;
				}
			}
		}
		me._sala_de_monitoramento.logicBlock_visible();
		me._sala_de_monitoramento.ggUpdatePosition=function (useTransition) {
		}
		el=me._text_4=document.createElement('div');
		els=me._text_4__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 4";
		el.ggDx=-1;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) - 1px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_4.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe \n    name=\"myiFrame\" \n    width=\"100%\" \n    height=\"100%\" \n    src=\"galeria\/sala_de_monitoramento\/index.html\" \n    scrolling=\"no\" \n    marginwidth=\"0\" \n    marginheight=\"0\" \n    style=\"border:0px none #ffffff;\">\n<\/iframe>", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_4.ggUpdateText();
		el.appendChild(els);
		me._text_4.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_4.ggUpdatePosition=function (useTransition) {
		}
		me._sala_de_monitoramento.appendChild(me._text_4);
		el=me._svg_fotos=document.createElement('div');
		els=me._svg_fotos__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij4KIDxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTJ6Ii8+Cjwvc3ZnPgo=';
		me._svg_fotos__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg _fotos";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._svg_fotos.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._svg_fotos.onclick=function (e) {
			me._fotos.style.transition='none';
			me._fotos.style.visibility='hidden';
			me._fotos.ggVisible=false;
		}
		me._svg_fotos.ggUpdatePosition=function (useTransition) {
		}
		me._sala_de_monitoramento.appendChild(me._svg_fotos);
		me._fotos.appendChild(me._sala_de_monitoramento);
		me.divSkin.appendChild(me._fotos);
		me._image_6.logicBlock_alpha();
		me.elementMouseOver['bt_escola']=false;
		me.elementMouseOver['bt_estdio']=false;
		me.elementMouseOver['bt_distrito_de_santa_rosa']=false;
		me.elementMouseOver['bt_ginsio']=false;
		me.elementMouseOver['bt_ubs']=false;
		me.elementMouseOver['bt_praa_ten_kennedy']=false;
		me.elementMouseOver['bt_obras']=false;
		me.elementMouseOver['bt_centro']=false;
		me.elementMouseOver['bt_escadaria']=false;
		me.elementMouseOver['bt_serra_do_estrondo']=false;
		me.elementMouseOver['bt_prefeitura']=false;
		me._timer_img_1.logicBlock_alpha();
		me._timer_img_2.logicBlock_alpha();
		me._timer_img_3.logicBlock_alpha();
		me._timer_img_4.logicBlock_alpha();
		me._timer_1.logicBlock_position();
		me._timer_bt_conheca.logicBlock_alpha();
		me._video_av_alfredo_nasser.logicBlock_scaling();
		me._video_alfredo_nasser.ggInitMedia('SC8r8SStecQ');
		me._video_av_inglaterra.logicBlock_scaling();
		me._video_inglaterra.ggInitMedia('eSfnQpKIt_');
		me._video_av_jose_alencar.logicBlock_scaling();
		me._video_jose_alencar.ggInitMedia('GtD5Z0KgdAU');
		me._video_av_paraiso.logicBlock_scaling();
		me._video_paraiso.ggInitMedia('pWOrwOzDovY');
		me._video_rec_centro_de_convencoes.logicBlock_scaling();
		me._video_centro_de_convencoes.ggInitMedia('kBTzEvbq-fM');
		me._video_rec_distrito_santa_luzia.logicBlock_scaling();
		me._video_distrito_santa_luzia.ggInitMedia('PJVC6666ywM');
		me._video_rec_escola.logicBlock_scaling();
		me._video_escola.ggInitMedia('QV8CzfjHgIE');
		me._video_rec_estadio.logicBlock_scaling();
		me._video_estadio.ggInitMedia('B8juUq0Mn7A');
		me._video_rec_kennedy.logicBlock_scaling();
		me._video_kennedy.ggInitMedia('RHxOkKh2PUM');
		me._video_rec_rual25.logicBlock_scaling();
		me._video_rual25.ggInitMedia('yPXtFfu1ngk');
		me._video_rec_gabinete_prefeito.logicBlock_scaling();
		me._video_gabinete_prefeito.ggInitMedia('n-wAITQj8FU');
		me._video_rec_escadaria.logicBlock_scaling();
		me._video_gabinete_escadaria.ggInitMedia('0dHEH7enIPA');
		me._video_rec_parque_dos_buritis.logicBlock_scaling();
		me._video_parque_dos_buritis.ggInitMedia('cZwprgubyq4');
		me._video_rec_ubs_araci.logicBlock_scaling();
		me._video_ubs_araci_1.ggInitMedia('7EjJauYaLCo');
		me._video_rec_ubs_novo.logicBlock_scaling();
		me._video_ubs_araci.ggInitMedia('2_EOHMJCgUk');
		me._fotos_inglaterra.logicBlock_visible();
		me._av_jose_alencar.logicBlock_visible();
		me._av_paraiso.logicBlock_visible();
		me._distrito_santa_luzia.logicBlock_visible();
		me._estadio.logicBlock_visible();
		me._gabinete.logicBlock_visible();
		me._ginasio.logicBlock_visible();
		me._parque_dos_buritis.logicBlock_visible();
		me._praca_ten_kennedy.logicBlock_visible();
		me._sala_de_monitoramento.logicBlock_visible();
		player.addListener('changenode', function(event) {
			me._image_6.logicBlock_alpha();
			me._cloner_obra.ggUpdateConditionNodeChange();
			me._cloner_pref.ggUpdateConditionNodeChange();
			me._cloner_ubs.ggUpdateConditionNodeChange();
			me._timer_img_1.logicBlock_alpha();
			me._timer_img_2.logicBlock_alpha();
			me._timer_img_3.logicBlock_alpha();
			me._timer_img_4.logicBlock_alpha();
			me._timer_1.logicBlock_position();
			me._timer_bt_conheca.logicBlock_alpha();
			me._fotos_inglaterra.logicBlock_visible();
			me._av_jose_alencar.logicBlock_visible();
			me._av_paraiso.logicBlock_visible();
			me._distrito_santa_luzia.logicBlock_visible();
			me._estadio.logicBlock_visible();
			me._gabinete.logicBlock_visible();
			me._ginasio.logicBlock_visible();
			me._parque_dos_buritis.logicBlock_visible();
			me._praca_ten_kennedy.logicBlock_visible();
			me._sala_de_monitoramento.logicBlock_visible();
		});
		player.addListener('configloaded', function(event) {
			me._video_av_alfredo_nasser.logicBlock_scaling();
			me._video_av_inglaterra.logicBlock_scaling();
			me._video_av_jose_alencar.logicBlock_scaling();
			me._video_av_paraiso.logicBlock_scaling();
			me._video_rec_centro_de_convencoes.logicBlock_scaling();
			me._video_rec_distrito_santa_luzia.logicBlock_scaling();
			me._video_rec_escola.logicBlock_scaling();
			me._video_rec_estadio.logicBlock_scaling();
			me._video_rec_kennedy.logicBlock_scaling();
			me._video_rec_rual25.logicBlock_scaling();
			me._video_rec_gabinete_prefeito.logicBlock_scaling();
			me._video_rec_escadaria.logicBlock_scaling();
			me._video_rec_parque_dos_buritis.logicBlock_scaling();
			me._video_rec_ubs_araci.logicBlock_scaling();
			me._video_rec_ubs_novo.logicBlock_scaling();
		});
		player.addListener('sizechanged', function(event) {
			me._variable_resp_phone.logicBlock();
			me._video_av_alfredo_nasser.logicBlock_scaling();
			me._video_av_inglaterra.logicBlock_scaling();
			me._video_av_jose_alencar.logicBlock_scaling();
			me._video_av_paraiso.logicBlock_scaling();
			me._video_rec_centro_de_convencoes.logicBlock_scaling();
			me._video_rec_distrito_santa_luzia.logicBlock_scaling();
			me._video_rec_escola.logicBlock_scaling();
			me._video_rec_estadio.logicBlock_scaling();
			me._video_rec_kennedy.logicBlock_scaling();
			me._video_rec_rual25.logicBlock_scaling();
			me._video_rec_gabinete_prefeito.logicBlock_scaling();
			me._video_rec_escadaria.logicBlock_scaling();
			me._video_rec_parque_dos_buritis.logicBlock_scaling();
			me._video_rec_ubs_araci.logicBlock_scaling();
			me._video_rec_ubs_novo.logicBlock_scaling();
		});
		player.addListener('viewerinit', function(event) {
			me._cloner_obra.ggUpdate();
			me._cloner_pref.ggUpdate();
			me._cloner_ubs.ggUpdate();
		});
	};
	function SkinCloner_cloner_ubs_Class(nodeId, parentScope, ggParent, parameter) {
		var me=this;
		var hs='';
		me.parentScope=parentScope;
		me.ggParent=ggParent;
		me.findElements=skin.findElements;
		me.ggIndex=parameter.index;
		me.ggNodeId=nodeId;
		me.ggTitle=parameter.title;
		me.ggUserdata=skin.player.getNodeUserdata(me.ggNodeId);
		me.ggUserdata.nodeid=me.ggNodeId;
		me.elementMouseDown={};
		me.elementMouseOver={};
			me.__div=document.createElement('div');
			me.__div.setAttribute('style','visibility: inherit; overflow: visible;');
			me.__div.style.position='absolute';
			me.__div.style.left=parameter.left;
			me.__div.style.top=parameter.top;
			me.__div.style.width='';
			me.__div.style.height='';
			me.__div.style.width=parameter.width;
			me.__div.style.height=parameter.height;
			me.__div.ggIsActive = function() {
				return player.getCurrentNode()==me.ggNodeId;
			}
			me.__div.ggElementNodeId=function() {
				return me.ggNodeId;
			}
		el=me._text_2=document.createElement('div');
		els=me._text_2__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='color : #000000;';
		hs+='height : auto;';
		hs+='left : -3px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 189px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='text-align: left;';
		hs+='white-space: pre-line;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._text_2.ggUpdateText=function() {
			var params = [];
			params.push(player._(String(me.ggUserdata.title)));
			var hs = player._("%1", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_2.ggUpdateText();
		el.appendChild(els);
		me._text_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_2.onclick=function (e) {
			player.openNext("{"+me.ggNodeId+"}","");
			if (player.transitionsDisabled) {
				skin._menu_ubs.style.transition='none';
			} else {
				skin._menu_ubs.style.transition='all 1000ms ease-out 0ms';
			}
			skin._menu_ubs.ggParameter.rx=-220;skin._menu_ubs.ggParameter.ry=0;
			skin._menu_ubs.style.transform=parameterToTransform(skin._menu_ubs.ggParameter);
			var flag=skin._menu.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				skin._menu.style.transition='none';
			} else {
				skin._menu.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				skin._menu.style.opacity='0';
				skin._menu.style.visibility='hidden';
			} else {
				skin._menu.style.opacity='1';
				skin._menu.style.visibility=skin._menu.ggVisible?'inherit':'hidden';
			}
			skin._menu.ggOpacitiyActive=!flag;
			var flag=skin._menu.ggPositonActive;
			if (player.transitionsDisabled) {
				skin._menu.style.transition='none';
			} else {
				skin._menu.style.transition='all 1000ms ease 0ms';
			}
			if (flag) {
				skin._menu.ggParameter.rx=0;skin._menu.ggParameter.ry=0;
			} else {
				skin._menu.ggParameter.rx=0;skin._menu.ggParameter.ry=500;
			}
				skin._menu.style.transform=parameterToTransform(skin._menu.ggParameter);
			skin._menu.ggPositonActive=!flag;
		}
		me._text_2.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._text_2.style.transition='none';
			} else {
				me._text_2.style.transition='all 500ms ease 0ms';
			}
			me._text_2.ggParameter.rx=20;me._text_2.ggParameter.ry=0;
			me._text_2.style.transform=parameterToTransform(me._text_2.ggParameter);
			me.elementMouseOver['text_2']=true;
		}
		me._text_2.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._text_2.style.transition='none';
			} else {
				me._text_2.style.transition='all 500ms ease 0ms';
			}
			me._text_2.ggParameter.rx=0;me._text_2.ggParameter.ry=0;
			me._text_2.style.transform=parameterToTransform(me._text_2.ggParameter);
			me.elementMouseOver['text_2']=false;
		}
		me._text_2.ggUpdatePosition=function (useTransition) {
		}
		me.__div.appendChild(me._text_2);
		me.elementMouseOver['text_2']=false;
	};
	function SkinCloner_cloner_pref_Class(nodeId, parentScope, ggParent, parameter) {
		var me=this;
		var hs='';
		me.parentScope=parentScope;
		me.ggParent=ggParent;
		me.findElements=skin.findElements;
		me.ggIndex=parameter.index;
		me.ggNodeId=nodeId;
		me.ggTitle=parameter.title;
		me.ggUserdata=skin.player.getNodeUserdata(me.ggNodeId);
		me.ggUserdata.nodeid=me.ggNodeId;
		me.elementMouseDown={};
		me.elementMouseOver={};
			me.__div=document.createElement('div');
			me.__div.setAttribute('style','visibility: inherit; overflow: visible;');
			me.__div.style.position='absolute';
			me.__div.style.left=parameter.left;
			me.__div.style.top=parameter.top;
			me.__div.style.width='';
			me.__div.style.height='';
			me.__div.style.width=parameter.width;
			me.__div.style.height=parameter.height;
			me.__div.ggIsActive = function() {
				return player.getCurrentNode()==me.ggNodeId;
			}
			me.__div.ggElementNodeId=function() {
				return me.ggNodeId;
			}
		el=me._text_20=document.createElement('div');
		els=me._text_20__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='color : #000000;';
		hs+='height : auto;';
		hs+='left : -3px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='text-align: left;';
		hs+='white-space: pre-line;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._text_20.ggUpdateText=function() {
			var params = [];
			params.push(player._(String(me.ggUserdata.title)));
			var hs = player._("%1", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_20.ggUpdateText();
		el.appendChild(els);
		me._text_20.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_20.onclick=function (e) {
			player.openNext("{"+me.ggNodeId+"}","");
			if (player.transitionsDisabled) {
				skin._menu_pref.style.transition='none';
			} else {
				skin._menu_pref.style.transition='all 1000ms ease-out 0ms';
			}
			skin._menu_pref.ggParameter.rx=-220;skin._menu_pref.ggParameter.ry=0;
			skin._menu_pref.style.transform=parameterToTransform(skin._menu_pref.ggParameter);
			var flag=skin._menu.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				skin._menu.style.transition='none';
			} else {
				skin._menu.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				skin._menu.style.opacity='0';
				skin._menu.style.visibility='hidden';
			} else {
				skin._menu.style.opacity='1';
				skin._menu.style.visibility=skin._menu.ggVisible?'inherit':'hidden';
			}
			skin._menu.ggOpacitiyActive=!flag;
			var flag=skin._menu.ggPositonActive;
			if (player.transitionsDisabled) {
				skin._menu.style.transition='none';
			} else {
				skin._menu.style.transition='all 1000ms ease 0ms';
			}
			if (flag) {
				skin._menu.ggParameter.rx=0;skin._menu.ggParameter.ry=0;
			} else {
				skin._menu.ggParameter.rx=0;skin._menu.ggParameter.ry=500;
			}
				skin._menu.style.transform=parameterToTransform(skin._menu.ggParameter);
			skin._menu.ggPositonActive=!flag;
		}
		me._text_20.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._text_20.style.transition='none';
			} else {
				me._text_20.style.transition='all 500ms ease 0ms';
			}
			me._text_20.ggParameter.rx=20;me._text_20.ggParameter.ry=0;
			me._text_20.style.transform=parameterToTransform(me._text_20.ggParameter);
			me.elementMouseOver['text_20']=true;
		}
		me._text_20.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._text_20.style.transition='none';
			} else {
				me._text_20.style.transition='all 500ms ease 0ms';
			}
			me._text_20.ggParameter.rx=0;me._text_20.ggParameter.ry=0;
			me._text_20.style.transform=parameterToTransform(me._text_20.ggParameter);
			me.elementMouseOver['text_20']=false;
		}
		me._text_20.ggUpdatePosition=function (useTransition) {
		}
		me.__div.appendChild(me._text_20);
		me.elementMouseOver['text_20']=false;
	};
	function SkinCloner_cloner_obra_Class(nodeId, parentScope, ggParent, parameter) {
		var me=this;
		var hs='';
		me.parentScope=parentScope;
		me.ggParent=ggParent;
		me.findElements=skin.findElements;
		me.ggIndex=parameter.index;
		me.ggNodeId=nodeId;
		me.ggTitle=parameter.title;
		me.ggUserdata=skin.player.getNodeUserdata(me.ggNodeId);
		me.ggUserdata.nodeid=me.ggNodeId;
		me.elementMouseDown={};
		me.elementMouseOver={};
			me.__div=document.createElement('div');
			me.__div.setAttribute('style','visibility: inherit; overflow: visible;');
			me.__div.style.position='absolute';
			me.__div.style.left=parameter.left;
			me.__div.style.top=parameter.top;
			me.__div.style.width='';
			me.__div.style.height='';
			me.__div.style.width=parameter.width;
			me.__div.style.height=parameter.height;
			me.__div.ggIsActive = function() {
				return player.getCurrentNode()==me.ggNodeId;
			}
			me.__div.ggElementNodeId=function() {
				return me.ggNodeId;
			}
		el=me._text_21=document.createElement('div');
		els=me._text_21__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='color : #000000;';
		hs+='height : auto;';
		hs+='left : -3px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._text_21.ggUpdateText=function() {
			var params = [];
			params.push(player._(String(me.ggUserdata.title)));
			var hs = player._("%1", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_21.ggUpdateText();
		el.appendChild(els);
		me._text_21.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_21.onclick=function (e) {
			player.openNext("{"+me.ggNodeId+"}","");
			if (player.transitionsDisabled) {
				skin._menu_obras.style.transition='none';
			} else {
				skin._menu_obras.style.transition='all 1000ms ease-out 0ms';
			}
			skin._menu_obras.ggParameter.rx=-220;skin._menu_obras.ggParameter.ry=0;
			skin._menu_obras.style.transform=parameterToTransform(skin._menu_obras.ggParameter);
			var flag=skin._menu.ggOpacitiyActive;
			if (player.transitionsDisabled) {
				skin._menu.style.transition='none';
			} else {
				skin._menu.style.transition='all 500ms ease-out 0ms';
			}
			if (flag) {
				skin._menu.style.opacity='0';
				skin._menu.style.visibility='hidden';
			} else {
				skin._menu.style.opacity='1';
				skin._menu.style.visibility=skin._menu.ggVisible?'inherit':'hidden';
			}
			skin._menu.ggOpacitiyActive=!flag;
			var flag=skin._menu.ggPositonActive;
			if (player.transitionsDisabled) {
				skin._menu.style.transition='none';
			} else {
				skin._menu.style.transition='all 1000ms ease 0ms';
			}
			if (flag) {
				skin._menu.ggParameter.rx=0;skin._menu.ggParameter.ry=0;
			} else {
				skin._menu.ggParameter.rx=0;skin._menu.ggParameter.ry=500;
			}
				skin._menu.style.transform=parameterToTransform(skin._menu.ggParameter);
			skin._menu.ggPositonActive=!flag;
		}
		me._text_21.onmouseenter=function (e) {
			if (player.transitionsDisabled) {
				me._text_21.style.transition='none';
			} else {
				me._text_21.style.transition='all 500ms ease 0ms';
			}
			me._text_21.ggParameter.rx=20;me._text_21.ggParameter.ry=0;
			me._text_21.style.transform=parameterToTransform(me._text_21.ggParameter);
			me.elementMouseOver['text_21']=true;
		}
		me._text_21.onmouseleave=function (e) {
			if (player.transitionsDisabled) {
				me._text_21.style.transition='none';
			} else {
				me._text_21.style.transition='all 500ms ease 0ms';
			}
			me._text_21.ggParameter.rx=0;me._text_21.ggParameter.ry=0;
			me._text_21.style.transform=parameterToTransform(me._text_21.ggParameter);
			me.elementMouseOver['text_21']=false;
		}
		me._text_21.ggUpdatePosition=function (useTransition) {
		}
		me.__div.appendChild(me._text_21);
		me.elementMouseOver['text_21']=false;
	};
	function SkinHotspotClass_ht_video_ubs_novo(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_ubs_novo=document.createElement('div');
		el.ggId="ht_video_UBS_Novo";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_ubs_novo.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_ubs_novo.onclick=function (e) {
			skin._video_rec_ubs_novo.style.transition='none';
			skin._video_rec_ubs_novo.style.visibility=(Number(skin._video_rec_ubs_novo.style.opacity)>0||!skin._video_rec_ubs_novo.style.opacity)?'inherit':'hidden';
			skin._video_rec_ubs_novo.ggVisible=true;
				player.playSound("Video_UBS_Novo","1");
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_ubs_novo.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_ubs_novo.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_ubs_novo']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_ubs_novo.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_ubs_novo']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_ubs_novo.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_ubs_novo.appendChild(me._lottie_video);
		me.elementMouseOver['ht_video_ubs_novo']=false;
			me.__div = me._ht_video_ubs_novo;
	};
	function SkinHotspotClass_ht_video_ubs_araci(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_ubs_araci=document.createElement('div');
		el.ggId="ht_video_UBS_Araci";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_ubs_araci.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_ubs_araci.onclick=function (e) {
			skin._video_rec_ubs_araci.style.transition='none';
			skin._video_rec_ubs_araci.style.visibility=(Number(skin._video_rec_ubs_araci.style.opacity)>0||!skin._video_rec_ubs_araci.style.opacity)?'inherit':'hidden';
			skin._video_rec_ubs_araci.ggVisible=true;
			if (skin._video_ubs_araci.ggApiPlayer) {
				if (skin._video_ubs_araci.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_ubs_araci.ggApiPlayer.playVideo();
					};
					if (skin._video_ubs_araci.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_ubs_araci.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_ubs_araci.ggApiPlayerType == 'vimeo') {
					skin._video_ubs_araci.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_UBS_Araci","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_ubs_araci.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_ubs_araci.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_ubs_araci']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_ubs_araci.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_ubs_araci']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_ubs_araci.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video0=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video0.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video0.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video0.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_ubs_araci.appendChild(me._lottie_video0);
		me.elementMouseOver['ht_video_ubs_araci']=false;
			me.__div = me._ht_video_ubs_araci;
	};
	function SkinHotspotClass_ht_video_parque_dos_buritis(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_parque_dos_buritis=document.createElement('div');
		el.ggId="ht_video_Parque_dos_Buritis";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_parque_dos_buritis.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_parque_dos_buritis.onclick=function (e) {
			skin._video_rec_parque_dos_buritis.style.transition='none';
			skin._video_rec_parque_dos_buritis.style.visibility=(Number(skin._video_rec_parque_dos_buritis.style.opacity)>0||!skin._video_rec_parque_dos_buritis.style.opacity)?'inherit':'hidden';
			skin._video_rec_parque_dos_buritis.ggVisible=true;
			if (skin._video_parque_dos_buritis.ggApiPlayer) {
				if (skin._video_parque_dos_buritis.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_parque_dos_buritis.ggApiPlayer.playVideo();
					};
					if (skin._video_parque_dos_buritis.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_parque_dos_buritis.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_parque_dos_buritis.ggApiPlayerType == 'vimeo') {
					skin._video_parque_dos_buritis.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_Parque_dos_Buritis","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_parque_dos_buritis.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_parque_dos_buritis.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_parque_dos_buritis']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_parque_dos_buritis.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_parque_dos_buritis']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_parque_dos_buritis.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video1=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video1.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video1.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_parque_dos_buritis.appendChild(me._lottie_video1);
		me.elementMouseOver['ht_video_parque_dos_buritis']=false;
			me.__div = me._ht_video_parque_dos_buritis;
	};
	function SkinHotspotClass_ht_video_escadaria(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_escadaria=document.createElement('div');
		el.ggId="ht_video_escadaria";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_escadaria.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_escadaria.onclick=function (e) {
			skin._video_rec_escadaria.style.transition='none';
			skin._video_rec_escadaria.style.visibility=(Number(skin._video_rec_escadaria.style.opacity)>0||!skin._video_rec_escadaria.style.opacity)?'inherit':'hidden';
			skin._video_rec_escadaria.ggVisible=true;
				player.playSound("Video_escadaria","1");
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_escadaria.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_escadaria.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_escadaria']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_escadaria.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_escadaria']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_escadaria.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video2=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video2.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video2.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_escadaria.appendChild(me._lottie_video2);
		me.elementMouseOver['ht_video_escadaria']=false;
			me.__div = me._ht_video_escadaria;
	};
	function SkinHotspotClass_ht_video_gabinete_prefeito(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_gabinete_prefeito=document.createElement('div');
		el.ggId="ht_video_Gabinete_Prefeito";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_gabinete_prefeito.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_gabinete_prefeito.onclick=function (e) {
			skin._video_rec_gabinete_prefeito.style.transition='none';
			skin._video_rec_gabinete_prefeito.style.visibility=(Number(skin._video_rec_gabinete_prefeito.style.opacity)>0||!skin._video_rec_gabinete_prefeito.style.opacity)?'inherit':'hidden';
			skin._video_rec_gabinete_prefeito.ggVisible=true;
			if (skin._video_gabinete_prefeito.ggApiPlayer) {
				if (skin._video_gabinete_prefeito.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_gabinete_prefeito.ggApiPlayer.playVideo();
					};
					if (skin._video_gabinete_prefeito.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_gabinete_prefeito.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_gabinete_prefeito.ggApiPlayerType == 'vimeo') {
					skin._video_gabinete_prefeito.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_Gabinete_Prefeito","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_gabinete_prefeito.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_gabinete_prefeito.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_gabinete_prefeito']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_gabinete_prefeito.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_gabinete_prefeito']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_gabinete_prefeito.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video3=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video3.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video3.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_gabinete_prefeito.appendChild(me._lottie_video3);
		me.elementMouseOver['ht_video_gabinete_prefeito']=false;
			me.__div = me._ht_video_gabinete_prefeito;
	};
	function SkinHotspotClass_ht_video_rual25(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_rual25=document.createElement('div');
		el.ggId="ht_video_rual25";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_rual25.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_rual25.onclick=function (e) {
			skin._video_rec_rual25.style.transition='none';
			skin._video_rec_rual25.style.visibility=(Number(skin._video_rec_rual25.style.opacity)>0||!skin._video_rec_rual25.style.opacity)?'inherit':'hidden';
			skin._video_rec_rual25.ggVisible=true;
			if (skin._video_rual25.ggApiPlayer) {
				if (skin._video_rual25.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_rual25.ggApiPlayer.playVideo();
					};
					if (skin._video_rual25.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_rual25.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_rual25.ggApiPlayerType == 'vimeo') {
					skin._video_rual25.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_rual25","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_rual25.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_rual25.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_rual25']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_rual25.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_rual25']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_rual25.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video4=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video4.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video4.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video4.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_rual25.appendChild(me._lottie_video4);
		me.elementMouseOver['ht_video_rual25']=false;
			me.__div = me._ht_video_rual25;
	};
	function SkinHotspotClass_ht_video_kennedy(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_kennedy=document.createElement('div');
		el.ggId="ht_video_kennedy";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_kennedy.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_kennedy.onclick=function (e) {
			skin._video_rec_estadio.style.transition='none';
			skin._video_rec_estadio.style.visibility=(Number(skin._video_rec_estadio.style.opacity)>0||!skin._video_rec_estadio.style.opacity)?'inherit':'hidden';
			skin._video_rec_estadio.ggVisible=true;
			if (skin._video_estadio.ggApiPlayer) {
				if (skin._video_estadio.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_estadio.ggApiPlayer.playVideo();
					};
					if (skin._video_estadio.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_estadio.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_estadio.ggApiPlayerType == 'vimeo') {
					skin._video_estadio.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_estadio","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_kennedy.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_kennedy.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_kennedy']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_kennedy.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_kennedy']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_kennedy.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video5=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video5.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video5.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video5.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_kennedy.appendChild(me._lottie_video5);
		me.elementMouseOver['ht_video_kennedy']=false;
			me.__div = me._ht_video_kennedy;
	};
	function SkinHotspotClass_ht_video_estadio(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_estadio=document.createElement('div');
		el.ggId="ht_video_estadio";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_estadio.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_estadio.onclick=function (e) {
			skin._video_rec_estadio.style.transition='none';
			skin._video_rec_estadio.style.visibility=(Number(skin._video_rec_estadio.style.opacity)>0||!skin._video_rec_estadio.style.opacity)?'inherit':'hidden';
			skin._video_rec_estadio.ggVisible=true;
			if (skin._video_estadio.ggApiPlayer) {
				if (skin._video_estadio.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_estadio.ggApiPlayer.playVideo();
					};
					if (skin._video_estadio.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_estadio.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_estadio.ggApiPlayerType == 'vimeo') {
					skin._video_estadio.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_estadio","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_estadio.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_estadio.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_estadio']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_estadio.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_estadio']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_estadio.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video6=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video6.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video6.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video6.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_estadio.appendChild(me._lottie_video6);
		me.elementMouseOver['ht_video_estadio']=false;
			me.__div = me._ht_video_estadio;
	};
	function SkinHotspotClass_ht_video_escola(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_escola=document.createElement('div');
		el.ggId="ht_video_escola";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_escola.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_escola.onclick=function (e) {
			skin._video_rec_escola.style.transition='none';
			skin._video_rec_escola.style.visibility=(Number(skin._video_rec_escola.style.opacity)>0||!skin._video_rec_escola.style.opacity)?'inherit':'hidden';
			skin._video_rec_escola.ggVisible=true;
			if (skin._video_escola.ggApiPlayer) {
				if (skin._video_escola.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_escola.ggApiPlayer.playVideo();
					};
					if (skin._video_escola.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_escola.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_escola.ggApiPlayerType == 'vimeo') {
					skin._video_escola.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_escola","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_escola.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_escola.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_escola']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_escola.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_escola']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_escola.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video7=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video7.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video7.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video7.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_escola.appendChild(me._lottie_video7);
		me.elementMouseOver['ht_video_escola']=false;
			me.__div = me._ht_video_escola;
	};
	function SkinHotspotClass_ht_video_distrito_santa_luzia(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_distrito_santa_luzia=document.createElement('div');
		el.ggId="ht_video_Distrito_Santa_Luzia";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_distrito_santa_luzia.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_distrito_santa_luzia.onclick=function (e) {
			skin._video_rec_distrito_santa_luzia.style.transition='none';
			skin._video_rec_distrito_santa_luzia.style.visibility=(Number(skin._video_rec_distrito_santa_luzia.style.opacity)>0||!skin._video_rec_distrito_santa_luzia.style.opacity)?'inherit':'hidden';
			skin._video_rec_distrito_santa_luzia.ggVisible=true;
			if (skin._video_distrito_santa_luzia.ggApiPlayer) {
				if (skin._video_distrito_santa_luzia.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_distrito_santa_luzia.ggApiPlayer.playVideo();
					};
					if (skin._video_distrito_santa_luzia.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_distrito_santa_luzia.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_distrito_santa_luzia.ggApiPlayerType == 'vimeo') {
					skin._video_distrito_santa_luzia.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_Distrito Santa Luzia","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_distrito_santa_luzia.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_distrito_santa_luzia.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_distrito_santa_luzia']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_distrito_santa_luzia.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_distrito_santa_luzia']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_distrito_santa_luzia.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video8=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video8.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video8.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video8.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_distrito_santa_luzia.appendChild(me._lottie_video8);
		me.elementMouseOver['ht_video_distrito_santa_luzia']=false;
			me.__div = me._ht_video_distrito_santa_luzia;
	};
	function SkinHotspotClass_ht_video_centro_de_convencoes(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_centro_de_convencoes=document.createElement('div');
		el.ggId="ht_video_centro_de_convencoes";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_centro_de_convencoes.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_centro_de_convencoes.onclick=function (e) {
			skin._video_rec_centro_de_convencoes.style.transition='none';
			skin._video_rec_centro_de_convencoes.style.visibility=(Number(skin._video_rec_centro_de_convencoes.style.opacity)>0||!skin._video_rec_centro_de_convencoes.style.opacity)?'inherit':'hidden';
			skin._video_rec_centro_de_convencoes.ggVisible=true;
			if (skin._video_centro_de_convencoes.ggApiPlayer) {
				if (skin._video_centro_de_convencoes.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_centro_de_convencoes.ggApiPlayer.playVideo();
					};
					if (skin._video_centro_de_convencoes.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_centro_de_convencoes.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_centro_de_convencoes.ggApiPlayerType == 'vimeo') {
					skin._video_centro_de_convencoes.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_centro_de_convencoes","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_centro_de_convencoes.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_centro_de_convencoes.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_centro_de_convencoes']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_centro_de_convencoes.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_centro_de_convencoes']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_centro_de_convencoes.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video9=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video9.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video9.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video9.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_centro_de_convencoes.appendChild(me._lottie_video9);
		me.elementMouseOver['ht_video_centro_de_convencoes']=false;
			me.__div = me._ht_video_centro_de_convencoes;
	};
	function SkinHotspotClass_ht_video_av_paraiso(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_av_paraiso=document.createElement('div');
		el.ggId="ht_video_av_paraiso";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_av_paraiso.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_av_paraiso.onclick=function (e) {
			skin._video_av_paraiso.style.transition='none';
			skin._video_av_paraiso.style.visibility=(Number(skin._video_av_paraiso.style.opacity)>0||!skin._video_av_paraiso.style.opacity)?'inherit':'hidden';
			skin._video_av_paraiso.ggVisible=true;
			if (skin._video_paraiso.ggApiPlayer) {
				if (skin._video_paraiso.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_paraiso.ggApiPlayer.playVideo();
					};
					if (skin._video_paraiso.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_paraiso.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_paraiso.ggApiPlayerType == 'vimeo') {
					skin._video_paraiso.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_paraiso","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_paraiso.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_paraiso.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_av_paraiso']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_paraiso.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_av_paraiso']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_paraiso.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video10=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video10.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video10.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video10.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_av_paraiso.appendChild(me._lottie_video10);
		me.elementMouseOver['ht_video_av_paraiso']=false;
			me.__div = me._ht_video_av_paraiso;
	};
	function SkinHotspotClass_ht_video_av_jose_alencar(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_av_jose_alencar=document.createElement('div');
		el.ggId="ht_video_av_jose_alencar";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_av_jose_alencar.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_av_jose_alencar.onclick=function (e) {
			skin._video_av_jose_alencar.style.transition='none';
			skin._video_av_jose_alencar.style.visibility=(Number(skin._video_av_jose_alencar.style.opacity)>0||!skin._video_av_jose_alencar.style.opacity)?'inherit':'hidden';
			skin._video_av_jose_alencar.ggVisible=true;
			if (skin._video_jose_alencar.ggApiPlayer) {
				if (skin._video_jose_alencar.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_jose_alencar.ggApiPlayer.playVideo();
					};
					if (skin._video_jose_alencar.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_jose_alencar.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_jose_alencar.ggApiPlayerType == 'vimeo') {
					skin._video_jose_alencar.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_jose_alencar","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_jose_alencar.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_jose_alencar.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_av_jose_alencar']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_jose_alencar.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_av_jose_alencar']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_jose_alencar.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video11=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video11.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video11.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video11.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_av_jose_alencar.appendChild(me._lottie_video11);
		me.elementMouseOver['ht_video_av_jose_alencar']=false;
			me.__div = me._ht_video_av_jose_alencar;
	};
	function SkinHotspotClass_ht_video_av_inglaterra(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_av_inglaterra=document.createElement('div');
		el.ggId="ht_video_av_inglaterra";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_av_inglaterra.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_av_inglaterra.onclick=function (e) {
			skin._video_av_inglaterra.style.transition='none';
			skin._video_av_inglaterra.style.visibility=(Number(skin._video_av_inglaterra.style.opacity)>0||!skin._video_av_inglaterra.style.opacity)?'inherit':'hidden';
			skin._video_av_inglaterra.ggVisible=true;
			if (skin._video_inglaterra.ggApiPlayer) {
				if (skin._video_inglaterra.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_inglaterra.ggApiPlayer.playVideo();
					};
					if (skin._video_inglaterra.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_inglaterra.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_inglaterra.ggApiPlayerType == 'vimeo') {
					skin._video_inglaterra.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_inglaterra","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_inglaterra.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_inglaterra.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_av_inglaterra']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_inglaterra.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_av_inglaterra']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_av_inglaterra.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video12=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video12.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video12.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video12.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_av_inglaterra.appendChild(me._lottie_video12);
		me.elementMouseOver['ht_video_av_inglaterra']=false;
			me.__div = me._ht_video_av_inglaterra;
	};
	function SkinHotspotClass_ht_video_alfredo_nasser(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_video_alfredo_nasser=document.createElement('div');
		el.ggId="ht_video_alfredo_nasser";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 3052px;';
		hs+='position : absolute;';
		hs+='top : 297px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_video_alfredo_nasser.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_video_alfredo_nasser.onclick=function (e) {
			skin._video_av_alfredo_nasser.style.transition='none';
			skin._video_av_alfredo_nasser.style.visibility=(Number(skin._video_av_alfredo_nasser.style.opacity)>0||!skin._video_av_alfredo_nasser.style.opacity)?'inherit':'hidden';
			skin._video_av_alfredo_nasser.ggVisible=true;
			if (skin._video_alfredo_nasser.ggApiPlayer) {
				if (skin._video_alfredo_nasser.ggApiPlayerType == 'youtube') {
					let youtubeMediaFunction = function() {
						skin._video_alfredo_nasser.ggApiPlayer.playVideo();
					};
					if (skin._video_alfredo_nasser.ggApiPlayerReady) {
						youtubeMediaFunction();
					} else {
						let youtubeApiInterval = setInterval(function() {
							if (skin._video_alfredo_nasser.ggApiPlayerReady) {
								clearInterval(youtubeApiInterval);
								youtubeMediaFunction();
							}
						}, 100);
					}
				} else if (skin._video_alfredo_nasser.ggApiPlayerType == 'vimeo') {
					skin._video_alfredo_nasser.ggApiPlayer.play();
				}
			} else {
				player.playSound("Video_alfredo_nasser","1");
			}
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_alfredo_nasser.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_alfredo_nasser.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_video_alfredo_nasser']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_alfredo_nasser.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_video_alfredo_nasser']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_video_alfredo_nasser.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_video13=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_video13.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie_video";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 70px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_video13.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_video13.ggUpdatePosition=function (useTransition) {
		}
		me._ht_video_alfredo_nasser.appendChild(me._lottie_video13);
		me.elementMouseOver['ht_video_alfredo_nasser']=false;
			me.__div = me._ht_video_alfredo_nasser;
	};
	function SkinHotspotClass_ht_node(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_node=document.createElement('div');
		el.ggId="ht_node";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_node.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_node.onclick=function (e) {
			player.openNext(player._(me.hotspot.url),"");
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_node']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.onmouseleave=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_node']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_1=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_1.json',
			autoplay: false,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggId="Lottie 1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='height : 80px;';
		hs+='left : calc(50% - ((80px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((80px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 80px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_1.ggUpdatePosition=function (useTransition) {
		}
		me._ht_node.appendChild(me._lottie_1);
		me.elementMouseOver['ht_node']=false;
		me._lottie_1.ggLottie.loop = true;
		me._lottie_1.addEventListener('mouseenter', function() {
			me._lottie_1.ggLottie.stop();
			me._lottie_1.ggLottie.setDirection(1);
			me._lottie_1.ggLottie.play();
		});
		me._lottie_1.addEventListener('mouseleave', function() {
			me._lottie_1.ggLottie.goToAndStop(0);
		});
			me.__div = me._ht_node;
	};
	me.addSkinHotspot=function(hotspot) {
		var hsinst = null;
			if (hotspot.skinid=='ht_node') {
				hotspot.skinid = 'ht_node';
				hsinst = new SkinHotspotClass_ht_node(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_alfredo_nasser') {
				hotspot.skinid = 'ht_video_alfredo_nasser';
				hsinst = new SkinHotspotClass_ht_video_alfredo_nasser(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_av_inglaterra') {
				hotspot.skinid = 'ht_video_av_inglaterra';
				hsinst = new SkinHotspotClass_ht_video_av_inglaterra(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_av_jose_alencar') {
				hotspot.skinid = 'ht_video_av_jose_alencar';
				hsinst = new SkinHotspotClass_ht_video_av_jose_alencar(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_av_paraiso') {
				hotspot.skinid = 'ht_video_av_paraiso';
				hsinst = new SkinHotspotClass_ht_video_av_paraiso(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_centro_de_convencoes') {
				hotspot.skinid = 'ht_video_centro_de_convencoes';
				hsinst = new SkinHotspotClass_ht_video_centro_de_convencoes(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_Distrito_Santa_Luzia') {
				hotspot.skinid = 'ht_video_Distrito_Santa_Luzia';
				hsinst = new SkinHotspotClass_ht_video_distrito_santa_luzia(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_escola') {
				hotspot.skinid = 'ht_video_escola';
				hsinst = new SkinHotspotClass_ht_video_escola(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_estadio') {
				hotspot.skinid = 'ht_video_estadio';
				hsinst = new SkinHotspotClass_ht_video_estadio(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_kennedy') {
				hotspot.skinid = 'ht_video_kennedy';
				hsinst = new SkinHotspotClass_ht_video_kennedy(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_rual25') {
				hotspot.skinid = 'ht_video_rual25';
				hsinst = new SkinHotspotClass_ht_video_rual25(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_Gabinete_Prefeito') {
				hotspot.skinid = 'ht_video_Gabinete_Prefeito';
				hsinst = new SkinHotspotClass_ht_video_gabinete_prefeito(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_escadaria') {
				hotspot.skinid = 'ht_video_escadaria';
				hsinst = new SkinHotspotClass_ht_video_escadaria(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_Parque_dos_Buritis') {
				hotspot.skinid = 'ht_video_Parque_dos_Buritis';
				hsinst = new SkinHotspotClass_ht_video_parque_dos_buritis(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_video_UBS_Araci') {
				hotspot.skinid = 'ht_video_UBS_Araci';
				hsinst = new SkinHotspotClass_ht_video_ubs_araci(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
		{
				hotspot.skinid = 'ht_video_UBS_Novo';
				hsinst = new SkinHotspotClass_ht_video_ubs_novo(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		}
		return hsinst;
	}
	me.removeSkinHotspots=function() {
		hotspotTemplates = {};
	}
	player.addListener('hotspotsremoved',function() {
			me.removeSkinHotspots();
	});
	player.addListener('changenode', function() {
		me.ggUserdata=player.userdata;
	});
	me.skinTimerEvent=function() {
		if (player.isInVR()) return;
		me.ggCurrentTime=new Date().getTime();
		me._timer_img_1.ggUpdateConditionTimer();
		me._timer_img_2.ggUpdateConditionTimer();
		me._timer_img_3.ggUpdateConditionTimer();
		me._timer_img_4.ggUpdateConditionTimer();
		me._timer_1.ggUpdateConditionTimer();
		me._timer_bt_conheca.ggUpdateConditionTimer();
		for (const id in hotspotTemplates) {
			const tmpl=hotspotTemplates[id];
			tmpl.forEach(function(hotspot) {
				if (hotspot.hotspotTimerEvent) {
					hotspot.hotspotTimerEvent();
				}
			});
		};
	};
	player.addListener('timer', me.skinTimerEvent);
	me.addSkin();
	var style = document.createElement('style');
	style.type = 'text/css';
	style.appendChild(document.createTextNode('.ggskin { font-family: Verdana, Arial, Helvetica, sans-serif; font-size: 14px; line-height: normal; } .ggmarkdown p,.ggmarkdown h1,.ggmarkdown h2,.ggmarkdown h3,.ggmarkdown h4 { margin-top: 0px } .ggmarkdown { white-space:normal }'));
	document.head.appendChild(style);
	document.addEventListener('keyup', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onclick) activeElement.onclick();
		}
	});
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onmousedown) activeElement.onmousedown();
		}
	});
	document.addEventListener('keyup', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onmouseup) activeElement.onmouseup();
		}
	});
	me.skinTimerEvent();
	document.fonts.onloadingdone = () => {
		me.updateSize(me.divSkin);
	}
};
function onYouTubeIframeAPIReady() {
	setTimeout(function(){
		var videoElements = document.querySelectorAll('.ggskin_video');
		for (var i=0; i<videoElements.length; i++) {
			if (videoElements[i].ggYoutubeApiReady) {
				videoElements[i].ggYoutubeApiReady();
			}
		}
	}, 1000);
}
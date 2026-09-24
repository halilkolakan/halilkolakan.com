<template>
  	<main v-if="!loading" id="hello">

    	<!-- gradients -->
    	<div class="css-blurry-gradient-blue"></div>
    	<div class="css-blurry-gradient-green"></div>

		<section class="hero">
		
			<div class="head">
				<span>
					{{ text.hello }}
				</span>
				<h1>{{ config.name }}</h1>
        <span class="diple flex">
          >&nbsp;
				<h2 class="line-1 anim-typewriter max-w-fit"> {{ config.role }} </h2>
        </span>
			</div>

			<div id="info">
				<p class="profile-lead">{{ text.profileLead }}</p>
				<p class="profile-detail">{{ text.profileDetail }}</p>
				<p class="focus-line">{{ text.focus }}</p>
				<div class="hero-actions">
					<NuxtLink class="hero-action primary" to="/contact-me">{{ text.contactMe }}</NuxtLink>
					<NuxtLink class="hero-action" to="/about-me">{{ text.viewProfile }}</NuxtLink>
				</div>
			</div>
		</section>

		<section data-aos="fade-up" class="game" v-if="!isMobile">
			<SnakeGame />
		</section>

	</main>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
const { content: config, text } = usePortfolio()

const isMobile = ref(false)
const loading = ref(false)

onMounted(() => {
  if (window.innerWidth <= 1024) isMobile.value = true
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})

function handleResize() {
  if (window.innerWidth <= 1024) {
    isMobile.value = true
  } else {
    isMobile.value = false
  }
}
</script>

<style scoped>
#hello {
  display: flex;
  height: 100%;
	min-height: 0;
  width: 100%;
  flex: 1 1 auto;
  padding-left: 275px;
	overflow: auto;
}
.hero {
	width: 100%;
	min-width: 0;
	justify-content: center;
	
}
.game {
	display: flex;
	flex-direction: column;
	width: 100%;
	height: 100%;
	justify-content: center;
/* 	align-items: center; */
	z-index: 20;
}

#hello .hero {
	display: flex;
	flex-direction: column;
	min-width: 0;
	/* display: grid;
	grid-template-columns: repeat(12, minmax(0, 1fr)); */
	margin: 0rem;
}


#hello .head span {
  font-size: 18px;
  line-height: 1;
  color: #E5E9F0;
  font-family: 'Fira Code Retina';
}

#hello .head h1 {
  font-size: 58px;
  line-height: 1;
  color: #E5E9F0;
  font-family: 'Fira Code Regular';
  padding-top: 1rem; /* 16px */
  padding-bottom: 1rem; /* 16px */
}

#hello .head h2, #hello .head .diple {
  font-size: 32px;
  line-height: 1;
  color: #4D5BCE;
  font-family: 'Fira Code Retina';
}

.head {
  padding-bottom: 3rem;
}

#info {
	display: flex;
	flex-direction: column;
}

#info > span {
  font-size: 14px;
  line-height: 1;
  color: #8da9c6;
  font-family: 'Fira Code Retina';
  padding-bottom: 1rem; /* 16px */
}

.profile-lead,
.profile-detail,
.focus-line {
	max-width: 650px;
	font-family: 'Fira Code Retina';
	line-height: 1.7;
}

.profile-lead {
	color: #E5E9F0;
	font-size: 18px;
}

.profile-detail {
	color: #8da9c6;
	font-size: 14px;
}

.focus-line {
	color: #43D9AD;
	font-size: 13px;
}

.hero-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	margin-top: 24px;
}

.hero-action {
	border: 1px solid #1E2D3D;
	padding: 10px 14px;
	color: #E5E9F0;
	font-family: 'Fira Code Retina';
	font-size: 12px;
	transition: background-color 0.2s, border-color 0.2s;
}

.hero-action:hover,
.hero-action.primary {
	background-color: #1E2D3D;
	border-color: #607B96;
}

.code {
  font-family: 'Fira Code Medium';
  color: #E5E9F0;
}

.code .identifier {
  color: #6172ff;
}

.code .variable-name {
  color: #43D9AD;
}

.code .operator {
  color: white;
}

.code .string {
  color: #E99287;
  text-decoration-line: underline;
  text-underline-offset: 4px;
}

#info {
	padding-block: 2.5rem;
}

#info .action {
	display: flex
}

.hide {
  display: none;
}

.css-blurry-gradient-blue {
  position: fixed;
  bottom: 25%;
  right: 5%;
  width: 300px;
  height: 300px;
	border-radius: 0% 0% 50% 50%;
  rotate: 10deg;
	filter: blur(70px);
  background: radial-gradient(circle at 50% 50%,rgba(77, 91, 206, 1), rgba(76, 0, 255, 0));
  opacity: 0.5;
  z-index: 10;
}

.css-blurry-gradient-green {
  position: absolute;
  top: 20%;
  right: 30%;
  width: 300px;
  height: 300px;
	border-radius: 0% 50% 0% 50%;
	filter: blur(70px);
  background: radial-gradient(circle at 50% 50%,rgba(67, 217, 173, 1), rgba(76, 0, 255, 0));
  opacity: 0.5;
  z-index: 10;
}

#info {
  font-size: 14px;
}

/* Typewrite Animation */

.line-1 {
    width: fit-content;
    border-right: 3px solid rgba(255,255,255,.75);
    white-space: nowrap;
    overflow: hidden;
    padding-right: 2px;
}

.anim-typewriter{
    animation: typewriter 3.5s steps(40) 1s 1 normal both,
    blinkTextCursor 800ms steps(40) infinite normal;
}

@keyframes typewriter{
  from{width: 0;}
  to{width: 100%;}
}

@keyframes blinkTextCursor{
  from{border-right-color: rgba(255,255,255,.75);}
  to{border-right-color: transparent;}
}


/* mobile */
@media (max-width: 768px) {

	#hello {
		padding-left: 0;
		padding-bottom: 1.5rem;
	}

	#hello .hero {
		display: flex;
		flex-direction: column;
		justify-content: flex-start;
		margin: 1rem;
	}
	.head {
		padding-top: 1.5rem;
		padding-bottom: 1.5rem;
	}

	#hello .head span {
		font-size: 14px;
		line-height: 1.4;
	}

	#hello .head h1 {
		font-size: clamp(2rem, 10vw, 3rem);
		line-height: 1.1;
		padding-top: 0.75rem;
		padding-bottom: 0.75rem;
		overflow-wrap: anywhere;
	}

	#hello .head h2, #hello .head .diple {
		font-size: clamp(1rem, 5vw, 1.35rem);
		line-height: 1.4;
		color: #43D9AD;
	}

	#hello .head .diple {
		align-items: flex-start;
		flex-wrap: wrap;
		min-width: 0;
	}

	.line-1 {
		white-space: normal;
		max-width: calc(100% - 1rem);
		border-right: 0;
		padding-right: 0;
		animation: none;
	}

	.profile-lead,
	.profile-detail,
	.focus-line {
		max-width: 100%;
		overflow-wrap: anywhere;
	}

	.profile-lead {
		font-size: 16px;
	}

	.profile-detail {
		font-size: 13px;
	}

	.focus-line {
		font-size: 12px;
	}

	#info {
		padding-block: 0;
	}

	.hero-actions {
		width: 100%;
		margin-top: 1.25rem;
		gap: 8px;
	}

	.hero-action {
		flex: 1 1 100%;
		text-align: center;
		padding: 10px 12px;
	}

}

/* tablet */
@media (min-width: 768px) and (max-width: 1024px) {
	#hello {
		padding-left: 0;
	}
	#hello .hero {
		display: flex;
		flex-direction: column;
		justify-content: center;
		margin: 1.75rem; /* 28px */
	}
	.head {
		padding-top: 4rem; /* 40px */
	}

}

@media (min-width: 1024px) and (max-width: 1320px) {
	#hello {
		padding-left: 135px;
	}
}


/* LG */

@media (min-width: 1024px) {

  .css-blurry-gradient-blue {
    position: fixed;
    bottom: 10%;
    right: 10%;
    width: 500px;
    height: 500px;
    opacity: 0.7;
    border-radius: 100% 50% 100% 0%;
  }

  .css-blurry-gradient-green {
    position: fixed;
    top: 10%;
    right: 35%;
    filter: blur(100px);
    rotate: 10deg;
    width: 400px;
    height: 400px;
    opacity: 0.5;
    border-radius: 100% 0% 0% 0%;
    rotate: 20deg;
  }
}

@media (min-width: 1920px){
	#hello {
		padding-left: 310px;
	}
	#hello .head h1 {
		font-size: 62px;
	}
}

</style>

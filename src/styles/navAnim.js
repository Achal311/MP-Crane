export const customEase =[0.16,1,0.3,1]
export const transition=(sec)=>{
    return {duration : sec, ease: customEase}
}
export const variants = {
    open: {
      transition: { staggerChildren: 0.02, delayChildren: 0.1}
    },
    closed: {
      transition: { staggerChildren: 0.05, staggerDirection: -1}
    },
    openMobile: {
      transition: { staggerChildren: 0.04, delayChildren: 0.1}
    },
    closedMobile: {
      transition: { staggerChildren: 0.04, staggerDirection: -1}
    },
  };
 export const item = {
    open: { opacity: 1, y:0 },
    closed: { opacity: 0, y:-5 },
    openMobile: { opacity: 1, y:0 },
    closedMobile: { opacity: 0, y:-10 },
  };
export const subMenuMobile = {
  initial : {
    opacity: 0 , 
    x:  -20
  },
  animate : {
    opacity: 1,
    x: 0 
  },
  exit : {
    opacity: 0, 
    x: -20
  }
}


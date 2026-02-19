from random import seed, shuffle, choice

password_len = 32
alfabet = list( '3FpmA1|}~[4qg\\d0.ySYHhN)k?"LowCvBz]aO&@(8$I6KZxu%2>ei9#\'7X^s_-T=WJ*{UDR5:bf+P/EV!rjcGM,n<`Qtl;' )

keys = [
    'Service 1',
    'Service 2',
    'Service 3'
]

seed( input() )

for key in keys:
    shuffle( alfabet )
    print( f"{ key }: { ''.join( choice( alfabet ) for _ in range( password_len ) ) }" )